import WarperHeader from "@/components/WarperHeader";
import WarperFooter from "@/components/WarperFooter";
import VoiceAssistant from "@/components/VoiceAssistant";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageSquare, Image } from "lucide-react";

const VoicePage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <WarperHeader />
      
      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">
            <span className="text-foreground">Warper AI – </span>
            <span className="text-primary glow-text">Voice Assistant</span>
          </h2>
          <div className="flex gap-2">
            <Link to="/chat">
              <Button variant="outline" className="gap-2">
                <MessageSquare className="w-4 h-4" />
                Chat
              </Button>
            </Link>
            <Link to="/image">
              <Button variant="outline" className="gap-2">
                <Image className="w-4 h-4" />
                Image
              </Button>
            </Link>
          </div>
        </div>

        <div className="h-[calc(100vh-220px)]">
          <VoiceAssistant />
        </div>
      </main>

      <WarperFooter />
    </div>
  );
};

export default VoicePage;
