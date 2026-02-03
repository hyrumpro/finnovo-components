import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Github, Twitter, Slack, Figma, Chrome } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "10M+", label: "Active Users" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "500K+", label: "Daily Requests" },
  { value: "150+", label: "Countries" },
];

const integrations = [
  { icon: Github, name: "GitHub" },
  { icon: Slack, name: "Slack" },
  { icon: Figma, name: "Figma" },
  { icon: Chrome, name: "Chrome" },
  { icon: Twitter, name: "Twitter" },
];

const HeroStats = () => {
  return (
    <section className="w-full py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6"
          >
            <Sparkles className="w-8 h-8 text-primary" />
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6">
            Scale without limits
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Enterprise-grade infrastructure that grows with your business. 
            Trusted by the world's leading companies.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="gap-2 h-12 px-8">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 border-border bg-card hover:bg-accent">
              View Documentation
            </Button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/50 transition-colors"
            >
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Integrations */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-6">
            Seamlessly integrates with your favorite tools
          </p>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            {integrations.map((integration, index) => (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
                title={integration.name}
              >
                <integration.icon className="w-5 h-5" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroStats;

export const HeroStatsCode = `import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Github, Slack, Figma } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "10M+", label: "Active Users" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "500K+", label: "Daily Requests" },
  { value: "150+", label: "Countries" },
];

const integrations = [Github, Slack, Figma];

const HeroStats = () => (
  <section className="w-full py-32 bg-background relative overflow-hidden">
    {/* Grid background */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />
    
    <div className="relative max-w-5xl mx-auto px-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
        <Sparkles className="w-8 h-8 text-primary" />
      </div>
      
      <h1 className="text-5xl font-bold mb-6">Scale without limits</h1>
      <p className="text-xl text-muted-foreground mb-10">
        Enterprise-grade infrastructure.
      </p>
      
      <div className="flex justify-center gap-4 mb-16">
        <Button size="lg">Get Started <ArrowRight /></Button>
        <Button size="lg" variant="outline">View Docs</Button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card border rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);`;
