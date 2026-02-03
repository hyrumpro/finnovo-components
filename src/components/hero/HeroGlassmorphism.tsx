import { motion } from "framer-motion";
import { ArrowRight, Zap, Lock, BarChart3, Layers, Globe, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Zap, label: "Lightning Fast", desc: "Sub-100ms latency" },
  { icon: Lock, label: "Secure by Default", desc: "Enterprise-grade" },
  { icon: BarChart3, label: "Real-time Analytics", desc: "Live insights" },
  { icon: Layers, label: "Scalable", desc: "Grows with you" },
  { icon: Globe, label: "Global CDN", desc: "150+ locations" },
  { icon: Cpu, label: "AI-Powered", desc: "Smart automation" },
];

const HeroGlassmorphism = () => {
  return (
    <section className="w-full py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Gradient Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-md border border-border mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-sm text-foreground">All systems operational</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight mb-6">
            Infrastructure that
            <br />
            <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
              scales with you
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Deploy globally, scale infinitely, and deliver exceptional experiences 
            with our next-generation cloud platform.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="gap-2 h-12 px-8 shadow-lg shadow-primary/20">
              Start Building
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 bg-card border-border hover:bg-accent">
              View Documentation
            </Button>
          </div>
        </motion.div>

        {/* Glass Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-cyan-500/50 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity" />
              
              {/* Card */}
              <div className="relative bg-card/60 backdrop-blur-md border border-border rounded-xl p-5 md:p-6 hover:border-primary/50 transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mb-4 group-hover:from-primary/20 group-hover:to-primary/10 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{feature.label}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 pt-10 border-t border-border"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "99.99%", label: "Uptime SLA" },
              { value: "150+", label: "Global Regions" },
              { value: "10M+", label: "API Requests/s" },
              { value: "24/7", label: "Support" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroGlassmorphism;

export const HeroGlassmorphismCode = `import { motion } from "framer-motion";
import { ArrowRight, Zap, Lock, BarChart3, Layers, Globe, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Zap, label: "Lightning Fast", desc: "Sub-100ms latency" },
  { icon: Lock, label: "Secure by Default", desc: "Enterprise-grade" },
  { icon: BarChart3, label: "Real-time Analytics", desc: "Live insights" },
  { icon: Layers, label: "Scalable", desc: "Grows with you" },
  { icon: Globe, label: "Global CDN", desc: "150+ locations" },
  { icon: Cpu, label: "AI-Powered", desc: "Smart automation" },
];

const HeroGlassmorphism = () => (
  <section className="w-full py-32 bg-background relative overflow-hidden">
    {/* Gradient Blobs */}
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
    <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />

    <div className="relative max-w-6xl mx-auto px-6 text-center">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-md border mb-8">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-sm">All systems operational</span>
      </div>

      <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6">
        Infrastructure that
        <br />
        <span className="bg-gradient-to-r from-primary to-cyan-500 bg-clip-text text-transparent">
          scales with you
        </span>
      </h1>

      <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
        Deploy globally, scale infinitely.
      </p>

      <div className="flex justify-center gap-4 mb-16">
        <Button size="lg" className="gap-2">Start Building <ArrowRight /></Button>
        <Button size="lg" variant="outline" className="bg-card/50 backdrop-blur-md">View Docs</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {features.map((feature) => (
          <motion.div
            key={feature.label}
            whileHover={{ y: -5 }}
            className="bg-card/60 backdrop-blur-md border rounded-xl p-6"
          >
            <feature.icon className="w-6 h-6 text-primary mb-4" />
            <h3 className="font-semibold mb-1">{feature.label}</h3>
            <p className="text-sm text-muted-foreground">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);`;