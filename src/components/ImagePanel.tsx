import { useState } from "react";
import { Image, Sparkles, Download, Loader2, Trash2, RefreshCw, ZoomIn, Wand2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useImageGeneration } from "@/hooks/useImageGeneration";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const ImagePanel = () => {
  const [prompt, setPrompt] = useState("");
  const [quality, setQuality] = useState("sdxl");
  const [editPrompt, setEditPrompt] = useState("");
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
  };

  const handleRegenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt first");
      return;
    }
    if (!user) {
      navigate("/auth");
      return;
    }
    await generateImage(prompt);
  };

  const handleUpscale = () => {
    if (images.length === 0) {
      toast.error("Generate an image first");
      return;
    }
    toast.info("Upscaling feature coming soon!");
  };

  const handleApplyEdit = () => {
    if (!editPrompt.trim()) {
      toast.error("Please describe the edit");
      return;
    }
    if (images.length === 0) {
      toast.error("Generate an image first");
      return;
    }
    toast.info("Image editing feature coming soon!");
    setEditPrompt("");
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

  const latestImage = images[0];

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Image className="w-5 h-5 text-accent" />
            AI Image Studio
          </h2>
          {images.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearImages}>
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Image Generator Card */}
        <div className="bg-background/50 rounded-lg border border-border p-4 space-y-4">
          <h3 className="font-medium text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            AI Image Generator
          </h3>

          {/* Quality Select */}
          <div className="space-y-2">
            <label className="text-xs text-muted-foreground">Quality</label>
            <Select value={quality} onValueChange={setQuality}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select quality" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sdxl">HD – Standard</SelectItem>
                <SelectItem value="4k">4K High Quality</SelectItem>
                <SelectItem value="ultra">Ultra Photoreal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Prompt Textarea */}
          <div className="space-y-2">
            <label className="text-xs text-muted-foreground">Describe your image</label>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={user ? "A futuristic city at sunset with flying cars..." : "Sign in to generate images..."}
              className="min-h-[80px] resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <Sparkles className="w-4 h-4 mr-2" />
              )}
              Generate
            </Button>
            <Button
              variant="outline"
              onClick={handleRegenerate}
              disabled={isGenerating || !prompt.trim()}
              title="Re-Generate"
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              onClick={handleUpscale}
              disabled={images.length === 0}
              title="Upscale"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>

          {/* Generated Image Display */}
          <div className="relative rounded-lg overflow-hidden border border-border bg-muted/30 aspect-square">
            {latestImage ? (
              <div className="relative w-full h-full group">
                <img
                  src={latestImage.url}
                  alt={latestImage.prompt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-xs text-foreground truncate mb-2">
                      {latestImage.prompt}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-3">
                  <Image className="w-6 h-6 text-accent" />
                </div>
                <p className="text-muted-foreground text-sm">Your image will appear here</p>
              </div>
            )}
          </div>

          {/* Download Button */}
          {latestImage && (
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => handleDownload(latestImage.url, latestImage.prompt)}
            >
              <Download className="w-4 h-4 mr-2" />
              Download Image
            </Button>
          )}
        </div>

        {/* Image Edit Bot Card */}
        <div className="bg-background/50 rounded-lg border border-border p-4 space-y-3">
          <h3 className="font-medium text-sm flex items-center gap-2">
            <Wand2 className="w-4 h-4 text-accent" />
            AI Image Edit Bot
          </h3>
          <p className="text-xs text-muted-foreground">
            Use AI to edit anything inside your generated image.
          </p>
          <div className="flex gap-2">
            <Input
              value={editPrompt}
              onChange={(e) => setEditPrompt(e.target.value)}
              placeholder="Remove background, change face, add sunset..."
              className="flex-1"
              onKeyDown={(e) => e.key === "Enter" && handleApplyEdit()}
            />
            <Button onClick={handleApplyEdit} disabled={!editPrompt.trim() || images.length === 0}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Loading State */}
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
