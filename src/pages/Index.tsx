import WarperHeader from "@/components/WarperHeader";
import WarperFooter from "@/components/WarperFooter";
import ChatPanel from "@/components/ChatPanel";
import ImagePanel from "@/components/ImagePanel";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <WarperHeader />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-foreground">Welcome to </span>
            <span className="text-primary glow-text">Warper AI</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Your intelligent assistant powered by multiple specialized agents. 
            Chat, generate images, and explore the future of AI interaction.
          </p>
        </div>

        <div className="space-y-6">
          {/* Image Generation Row */}
          <div className="w-full">
            <ImagePanel />
          </div>
          
          {/* Chat Row */}
          <div className="w-full">
            <ChatPanel />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Users", value: "10K+", color: "text-primary" },
            { label: "Messages Processed", value: "1M+", color: "text-accent" },
            { label: "Images Generated", value: "500K+", color: "text-chart-3" },
            { label: "Agents Available", value: "12", color: "text-chart-4" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-xl border border-border p-4 text-center"
            >
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </main>

      <WarperFooter />
    </div>
  );
};

export default Index;
