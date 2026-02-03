import { motion } from "framer-motion";
import { ArrowRight, Bot, Sparkles, Code, Share2, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

const agents = [
  { icon: Code, label: "Code Assistant" },
  { icon: Share2, label: "Social Media Scheduler" },
  { icon: Bot, label: "Research Assistant" },
  { icon: Palette, label: "Creative Designer" },
];

const models = [
  { name: "Anthropic", color: "text-orange-500" },
  { name: "OpenAI", color: "text-emerald-500" },
  { name: "Gemini", color: "text-blue-500" },
  { name: "Mistral", color: "text-purple-500" },
];

const HeroMinimal = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight mb-6">
            Your next AI Agents
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            The best of AI agents in one place. With all models, all tools, and all integrations.
          </p>
          <Button size="lg" className="gap-2 px-8 h-12 text-base">
            GET STARTED
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Product Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-xl"
        >
          <p className="text-center text-sm text-muted-foreground mb-6">
            AI Agents that do the work for you
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Agents Card */}
            <div className="bg-muted/50 rounded-xl p-5 border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">AI Agents</h3>
                <span className="text-xs bg-background px-2 py-1 rounded-md border border-border text-muted-foreground">
                  Select Agent
                </span>
              </div>
              <div className="space-y-2">
                {agents.map((agent, index) => (
                  <motion.div
                    key={agent.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-background/50 transition-colors cursor-pointer"
                  >
                    <agent.icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{agent.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Models Card */}
            <div className="bg-muted/50 rounded-xl p-5 border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">All best models</h3>
                <span className="text-xs bg-background px-2 py-1 rounded-md border border-border text-muted-foreground">
                  {models.length} Models
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {models.map((model, index) => (
                  <motion.div
                    key={model.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-2 p-2"
                  >
                    <Sparkles className={`w-4 h-4 ${model.color}`} />
                    <span className="text-sm text-foreground">{model.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-muted-foreground mb-2">Scroll to explore</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full mx-auto flex items-start justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroMinimal;

export const HeroMinimalCode = `import { motion } from "framer-motion";
import { ArrowRight, Bot, Sparkles, Code, Share2, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

const agents = [
  { icon: Code, label: "Code Assistant" },
  { icon: Share2, label: "Social Media Scheduler" },
  { icon: Bot, label: "Research Assistant" },
  { icon: Palette, label: "Creative Designer" },
];

const HeroMinimal = () => (
  <section className="w-full py-24 bg-background">
    <div className="max-w-5xl mx-auto px-6 text-center">
      <h1 className="text-6xl font-bold tracking-tight mb-6">Your next AI Agents</h1>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
        The best of AI agents in one place.
      </p>
      <Button size="lg" className="gap-2">
        GET STARTED <ArrowRight className="w-4 h-4" />
      </Button>

      {/* Product Preview */}
      <div className="mt-12 bg-card border rounded-2xl p-8 shadow-xl">
        <div className="grid grid-cols-2 gap-4">
          {/* Agent & Model cards */}
        </div>
      </div>
    </div>
  </section>
);`;
