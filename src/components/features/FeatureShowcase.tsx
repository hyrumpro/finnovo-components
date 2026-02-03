import { motion } from "framer-motion";
import { Cpu, Wifi, Battery, Smartphone } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Powerful Performance",
    description: "Built on cutting-edge technology for blazing-fast operations.",
    stat: "10x",
    statLabel: "Faster",
  },
  {
    icon: Wifi,
    title: "Always Connected",
    description: "Real-time sync across all your devices seamlessly.",
    stat: "99.9%",
    statLabel: "Uptime",
  },
  {
    icon: Battery,
    title: "Efficient Design",
    description: "Optimized to consume minimal resources while delivering maximum output.",
    stat: "50%",
    statLabel: "Less Energy",
  },
  {
    icon: Smartphone,
    title: "Cross Platform",
    description: "Works beautifully on web, mobile, and desktop applications.",
    stat: "5+",
    statLabel: "Platforms",
  },
];

const FeatureShowcase = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          New Features
        </motion.div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Supercharged capabilities
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Experience the next generation of productivity tools.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative p-6 rounded-2xl border border-border bg-card overflow-hidden group"
          >
            {/* Background gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative flex items-start justify-between">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
              
              <div className="text-right pl-4">
                <div className="text-2xl font-bold text-primary">{feature.stat}</div>
                <div className="text-xs text-muted-foreground">{feature.statLabel}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FeatureShowcase;

export const FeatureShowcaseCode = `import { motion } from "framer-motion";
import { Cpu, Wifi, Battery, Smartphone } from "lucide-react";

const features = [
  { icon: Cpu, title: "Powerful Performance", description: "Built on cutting-edge...", stat: "10x", statLabel: "Faster" },
  { icon: Wifi, title: "Always Connected", description: "Real-time sync...", stat: "99.9%", statLabel: "Uptime" },
  // ... more features
];

const FeatureShowcase = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    {features.map((feature, index) => (
      <motion.div
        key={feature.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="p-6 rounded-2xl border bg-card group"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-4">
              <feature.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.description}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{feature.stat}</div>
            <div className="text-xs text-muted-foreground">{feature.statLabel}</div>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
);`;
