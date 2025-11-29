import { MessageSquare, Calculator, TrendingUp, GraduationCap, Code } from "lucide-react";
import { cn } from "@/lib/utils";

const agents = [
  { id: "chat", name: "Chat", icon: MessageSquare, description: "General conversation" },
  { id: "math", name: "Math", icon: Calculator, description: "Problem solving" },
  { id: "finance", name: "Finance", icon: TrendingUp, description: "Financial analysis" },
  { id: "education", name: "Education", icon: GraduationCap, description: "Simple explanations" },
  { id: "ai-engineer", name: "AI Engineer", icon: Code, description: "Code & architecture" },
];

interface AgentSelectorProps {
  selected: string;
  onSelect: (id: string) => void;
}

const AgentSelector = ({ selected, onSelect }: AgentSelectorProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      {agents.map((agent) => {
        const Icon = agent.icon;
        const isSelected = selected === agent.id;
        
        return (
          <button
            key={agent.id}
            onClick={() => onSelect(agent.id)}
            className={cn(
              "p-3 rounded-lg border transition-all duration-300 text-left",
              isSelected
                ? "bg-primary/10 border-primary glow-border"
                : "bg-card border-border hover:border-primary/50 hover:bg-card/80"
            )}
          >
            <Icon className={cn(
              "w-5 h-5 mb-2 transition-colors",
              isSelected ? "text-primary" : "text-muted-foreground"
            )} />
            <p className={cn(
              "text-sm font-medium",
              isSelected ? "text-primary" : "text-foreground"
            )}>
              {agent.name}
            </p>
            <p className="text-xs text-muted-foreground">{agent.description}</p>
          </button>
        );
      })}
    </div>
  );
};

export default AgentSelector;
