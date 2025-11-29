import { useState } from "react";
import { Image, Sparkles, Download, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useImageGeneration } from "@/hooks/useImageGeneration";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const ImagePanel = () => {
  const [prompt, setPrompt] = useState("");
  const { images, isGenerating, generateImage, clearImages } = useImageGeneration();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    if (!user) {
      navigate("/auth");
      return;
    }

    await generateImage(prompt);
    setPrompt("");
  };

  const handleDownload = async (imageUrl: string, imagePrompt: string) => {
    try {
      const link = document.createElement("a");
      link.href = imageUrl;
      link.download = `warper-${imagePrompt.slice(0, 20).replace(/\s+/g, "-")}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download error:", error);
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden flex flex-col h-[600px]">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Image className="w-5 h-5 text-accent" />
            AI Image Generator
          </h2>
          {images.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearImages}>
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
        <div className="flex gap-2">
          <Input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            placeholder={user ? "Describe your image..." : "Sign in to generate..."}
            className="flex-1"
          />
          <Button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-background/50">
        {images.length === 0 && !isGenerating ? (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
              <Image className="w-8 h-8 text-accent" />
            </div>
            <p className="text-muted-foreground text-sm">
              No images generated yet
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              Enter a prompt to create stunning AI images
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {images.map((image) => (
              <div
                key={image.id}
                className="group relative rounded-lg overflow-hidden border border-border"
              >
                <img
                  src={image.url}
                  alt={image.prompt}
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-xs text-foreground truncate mb-2">
                      {image.prompt}
                    </p>
                    <Button 
                      size="sm" 
                      variant="secondary" 
                      className="w-full"
                      onClick={() => handleDownload(image.url, image.prompt)}
                    >
                      <Download className="w-3 h-3 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isGenerating && (
        <div className="p-4 border-t border-border bg-card">
          <div className="flex items-center gap-3">
            <Loader2 className="w-4 h-4 text-accent animate-spin" />
            <p className="text-sm text-muted-foreground">Generating your image...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImagePanel;
