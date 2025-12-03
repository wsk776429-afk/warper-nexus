import { useState } from "react";
import { Mic, MicOff, Volume2, VolumeX, Trash2, Send, User, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useVoiceAssistant } from "@/hooks/useVoiceAssistant";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const VoiceAssistant = () => {
  const {
    messages,
    isListening,
    isSpeaking,
    isProcessing,
    voiceGender,
    transcript,
    setVoiceGender,
    toggleListening,
    stopSpeaking,
    sendToAI,
    clearMessages,
  } = useVoiceAssistant();

  const [textInput, setTextInput] = useState("");

  const handleTextSubmit = () => {
    if (!textInput.trim()) return;
    sendToAI(textInput.trim());
    setTextInput("");
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-primary" />
            Voice Assistant
          </h2>
          <div className="flex items-center gap-2">
            <Select value={voiceGender} onValueChange={(v) => setVoiceGender(v as "male" | "female")}>
              <SelectTrigger className="w-28 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="male">Male</SelectItem>
              </SelectContent>
            </Select>
            {messages.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearMessages}>
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
        
        {/* Voice Control */}
        <div className="flex items-center justify-center gap-4">
          <Button
            size="lg"
            variant={isListening ? "destructive" : "default"}
            className={cn(
              "rounded-full w-16 h-16 transition-all",
              isListening && "animate-pulse"
            )}
            onClick={toggleListening}
          >
            {isListening ? (
              <MicOff className="w-6 h-6" />
            ) : (
              <Mic className="w-6 h-6" />
            )}
          </Button>
          
          {isSpeaking && (
            <Button
              size="lg"
              variant="outline"
              className="rounded-full w-16 h-16"
              onClick={stopSpeaking}
            >
              <VolumeX className="w-6 h-6" />
            </Button>
          )}
        </div>

        {/* Status */}
        <div className="text-center mt-2">
          {isListening && (
            <p className="text-sm text-primary animate-pulse">
              🎤 Listening... {transcript && `"${transcript}"`}
            </p>
          )}
          {isProcessing && (
            <p className="text-sm text-muted-foreground">
              ⏳ Processing...
            </p>
          )}
          {isSpeaking && (
            <p className="text-sm text-primary">
              🔊 Speaking...
            </p>
          )}
          {!isListening && !isProcessing && !isSpeaking && (
            <p className="text-sm text-muted-foreground">
              Tap the mic to speak or type below
            </p>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/50">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Volume2 className="w-8 h-8 text-primary" />
            </div>
            <p className="text-muted-foreground text-sm">
              Ask me anything! I'll respond with voice.
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              Try: "What's the weather like?" or "Tell me a joke"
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
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
            </div>
            {message.role === "user" && (
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-accent" />
              </div>
            )}
          </div>
        ))}
        
        {isProcessing && messages[messages.length - 1]?.role === "user" && (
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
      </div>

      {/* Text Input */}
      <div className="p-4 border-t border-border bg-card">
        <div className="flex gap-2">
          <Input
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleTextSubmit()}
            placeholder="Or type your message..."
            className="flex-1"
          />
          <Button onClick={handleTextSubmit} disabled={!textInput.trim() || isProcessing}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;
