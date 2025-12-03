import { Bot, Sparkles, LogOut, User, Coins, MessageSquare, ImageIcon, Volume2, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const WarperHeader = () => {
  const { user, profile, signOut, loading } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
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
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <NavLink 
            to="/chat"
            className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/10 transition-colors flex items-center gap-2"
            activeClassName="bg-primary/10 text-primary"
          >
            <MessageSquare className="w-4 h-4" />
            Chat
          </NavLink>
          <NavLink 
            to="/voice"
            className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/10 transition-colors flex items-center gap-2"
            activeClassName="bg-primary/10 text-primary"
          >
            <Volume2 className="w-4 h-4" />
            Voice
          </NavLink>
          <NavLink 
            to="/image"
            className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/10 transition-colors flex items-center gap-2"
            activeClassName="bg-primary/10 text-primary"
          >
            <ImageIcon className="w-4 h-4" />
            Image
          </NavLink>
          <NavLink 
            to="/tools"
            className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/10 transition-colors flex items-center gap-2"
            activeClassName="bg-primary/10 text-primary"
          >
            <Wrench className="w-4 h-4" />
            Tools
          </NavLink>
        </nav>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Online</span>
          </div>

          {!loading && user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">{profile?.name || "User"}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem className="flex items-center gap-2">
                  <Coins className="w-4 h-4 text-primary" />
                  <span>{profile?.credits ?? 0} credits</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  );
};

export default WarperHeader;
