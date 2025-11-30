import { useState, useRef, useEffect } from "react";
import { Send, Mic, MicOff, Bot, User, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AgentSelector from "./AgentSelector";
import { cn } from "@/lib/utils";
import { useChat } from "@/hooks/useChat";
import { useAuth } from "@/contexts/AuthContext";
import { useAgentClassifier } from "@/hooks/useAgentClassifier";
import { useNavigate } from "react-router-dom";

const ChatPanel = () => {
  const { messages, isLoading, sendMessage, clearMessages } = useChat();
  const { user } = useAuth();
  const { classifyQuery } = useAgentClassifier();
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("chat");
  const [suggestedAgent, setSuggestedAgent] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-classify as user types
  useEffect(() => {
    if (input.trim().length > 10) {
      const detected = classifyQuery(input);
      setSuggestedAgent(detected !== "chat" ? detected : null);
    } else {
      setSuggestedAgent(null);
    }
  }, [input, classifyQuery]);

  const getAgentName = (id: string) => {
    const names: Record<string, string> = {
      chat: "General Chat",
      math: "Math Solver",
      finance: "Finance Analyst",
      education: "Education Tutor",
      code: "Coding Engineer",
      image: "Image Designer",
      business: "Business Analyst",
      legal: "Legal Helper",
      travel: "Travel Assistant",
      fitness: "Fitness Coach",
      medical: "Medical Info",
      news: "News & Research",
      "ai-engineer": "AI Engineer",
    };
    return names[id] || "General Chat";
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    
    if (!user) {
      navigate("/auth");
      return;
    }

    const message = input;
    setInput("");
    setSuggestedAgent(null);
    await sendMessage(message, selectedAgent);
  };

  const toggleVoice = () => {
    setIsListening(!isListening);
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden flex flex-col h-[600px]">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            Multi-Agent Chat
          </h2>
          {messages.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearMessages}>
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
        <AgentSelector 
          selected={selectedAgent} 
          onSelect={setSelectedAgent}
          suggestedAgent={suggestedAgent}
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/50">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Bot className="w-8 h-8 text-primary" />
            </div>
            <p className="text-muted-foreground text-sm">
              Select an agent and ask me anything!
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              AI will auto-suggest the best agent as you type
            </p>
          </div>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex gap-3",
              message.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            {message.role === "assistant" && (
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary" />
              </div>
            )}
            <div
              className={cn(
                "max-w-[80%] rounded-xl p-3",
                message.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary"
              )}
            >
              {message.role === "assistant" && message.agent && (
                <p className="text-xs text-primary mb-1 font-medium">
                  {getAgentName(message.agent)}
                </p>
              )}
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
            </div>
            {message.role === "user" && (
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-accent" />
              </div>
            )}
          </div>
        ))}
        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary animate-pulse" />
            </div>
            <div className="bg-secondary rounded-xl p-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-border bg-card">
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleVoice}
            className={cn(
              "flex-shrink-0 transition-all",
              isListening && "bg-destructive/20 border-destructive text-destructive"
            )}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </Button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder={user ? "Ask anything... (AI suggests agents as you type)" : "Sign in to chat..."}
            className="flex-1"
          />
          <Button onClick={handleSend} disabled={!input.trim() || isLoading}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
