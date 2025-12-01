import WarperHeader from "@/components/WarperHeader";
import WarperFooter from "@/components/WarperFooter";
import ImagePanel from "@/components/ImagePanel";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

const ImagePage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <WarperHeader />
      
      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">
            <span className="text-foreground">Warper AI – </span>
            <span className="text-accent glow-text">Image Generator</span>
          </h2>
          <Link to="/chat">
            <Button variant="outline" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              Chat Page
            </Button>
          </Link>
        </div>

        <div className="h-[calc(100vh-220px)] max-w-2xl mx-auto">
          <ImagePanel />
        </div>
      </main>

      <WarperFooter />
    </div>
  );
};

export default ImagePage;
