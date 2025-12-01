import WarperHeader from "@/components/WarperHeader";
import WarperFooter from "@/components/WarperFooter";
import ChatPanel from "@/components/ChatPanel";
import ImagePanel from "@/components/ImagePanel";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <WarperHeader />
      
      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="mb-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            <span className="text-foreground">Welcome to </span>
            <span className="text-primary glow-text">Warper AI</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Your intelligent assistant powered by multiple specialized agents.
          </p>
        </div>

        {/* Split Screen Layout */}
        <div className="grid lg:grid-cols-[45fr_55fr] gap-4 min-h-[calc(100vh-280px)]">
          {/* Left: Image Studio */}
          <div className="order-2 lg:order-1">
            <ImagePanel />
          </div>
          
          {/* Right: Chat Agents */}
          <div className="order-1 lg:order-2">
            <ChatPanel />
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Active Users", value: "10K+", color: "text-primary" },
            { label: "Messages Processed", value: "1M+", color: "text-accent" },
            { label: "Images Generated", value: "500K+", color: "text-chart-3" },
            { label: "Agents Available", value: "12", color: "text-chart-4" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-lg border border-border p-3 text-center"
            >
              <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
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
