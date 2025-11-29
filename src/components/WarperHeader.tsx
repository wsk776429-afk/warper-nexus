import { Bot, Sparkles } from "lucide-react";

const WarperHeader = () => {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center glow-border">
              <Bot className="w-6 h-6 text-primary" />
            </div>
            <Sparkles className="w-4 h-4 text-accent absolute -top-1 -right-1 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              <span className="text-primary glow-text">WARPER</span>
              <span className="text-foreground ml-1">AI</span>
            </h1>
            <p className="text-xs text-muted-foreground">Intelligent Human-Adaptive Platform</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm text-muted-foreground">Online</span>
        </div>
      </div>
    </header>
  );
};

export default WarperHeader;
