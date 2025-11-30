import { 
  MessageSquare, 
  Calculator, 
  TrendingUp, 
  GraduationCap, 
  Code,
  Image,
  Briefcase,
  Scale,
  Plane,
  Dumbbell,
  Stethoscope,
  Newspaper,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

const agents = [
  { id: "chat", name: "General Chat", icon: MessageSquare, description: "Friendly companion" },
  { id: "math", name: "Math Solver", icon: Calculator, description: "Step-by-step solutions" },
  { id: "finance", name: "Finance Analyst", icon: TrendingUp, description: "Markets & investments" },
  { id: "education", name: "Education Tutor", icon: GraduationCap, description: "Learn anything" },
  { id: "code", name: "Coding Engineer", icon: Code, description: "Debug & build" },
  { id: "image", name: "Image Designer", icon: Image, description: "Visual prompts" },
  { id: "business", name: "Business Analyst", icon: Briefcase, description: "Strategy & KPIs" },
  { id: "legal", name: "Legal Helper", icon: Scale, description: "Legal information" },
  { id: "travel", name: "Travel Assistant", icon: Plane, description: "Plan your trips" },
  { id: "fitness", name: "Fitness Coach", icon: Dumbbell, description: "Health & wellness" },
  { id: "medical", name: "Medical Info", icon: Stethoscope, description: "Health information" },
  { id: "news", name: "News & Research", icon: Newspaper, description: "Current events" },
];

interface AgentSelectorProps {
  selected: string;
  onSelect: (id: string) => void;
  suggestedAgent?: string | null;
}

const AgentSelector = ({ selected, onSelect, suggestedAgent }: AgentSelectorProps) => {
  return (
    <div className="space-y-2">
      {suggestedAgent && suggestedAgent !== selected && (
        <div 
          className="flex items-center gap-2 text-xs text-primary cursor-pointer hover:text-primary/80 transition-colors"
          onClick={() => onSelect(suggestedAgent)}
        >
          <Sparkles className="w-3 h-3" />
          <span>AI suggests: <strong>{agents.find(a => a.id === suggestedAgent)?.name}</strong> - Click to switch</span>
        </div>
      )}
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {agents.map((agent) => {
          const Icon = agent.icon;
          const isSelected = selected === agent.id;
          const isSuggested = suggestedAgent === agent.id && !isSelected;
          
          return (
            <button
              key={agent.id}
              onClick={() => onSelect(agent.id)}
              className={cn(
                "p-2 rounded-lg border transition-all duration-300 text-left",
                isSelected
                  ? "bg-primary/10 border-primary glow-border"
                  : isSuggested
                  ? "bg-primary/5 border-primary/50"
                  : "bg-card border-border hover:border-primary/50 hover:bg-card/80"
              )}
            >
              <Icon className={cn(
                "w-4 h-4 mb-1 transition-colors",
                isSelected ? "text-primary" : isSuggested ? "text-primary/70" : "text-muted-foreground"
              )} />
              <p className={cn(
                "text-xs font-medium truncate",
                isSelected ? "text-primary" : "text-foreground"
              )}>
                {agent.name}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">{agent.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AgentSelector;
