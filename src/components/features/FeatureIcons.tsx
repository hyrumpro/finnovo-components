import { motion } from "framer-motion";
import { 
  Cloud, 
  Database, 
  Lock, 
  Zap, 
  Globe2, 
  Puzzle,
  GitBranch,
  Terminal
} from "lucide-react";

const features = [
  { icon: Cloud, label: "Cloud Native" },
  { icon: Database, label: "Databases" },
  { icon: Lock, label: "Security" },
  { icon: Zap, label: "Performance" },
  { icon: Globe2, label: "Global CDN" },
  { icon: Puzzle, label: "Integrations" },
  { icon: GitBranch, label: "Version Control" },
  { icon: Terminal, label: "CLI Tools" },
];

const FeatureIcons = () => {
  return (
    <div className="w-full max-w-3xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Everything included
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          All the tools you need in one platform.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {features.map((feature, index) => (
          <motion.div
            key={feature.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="flex flex-col items-center justify-center p-6 rounded-2xl border border-border bg-card hover:bg-muted/50 hover:border-primary/30 transition-all duration-300 cursor-pointer group"
          >
            <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors">
              <feature.icon className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <span className="text-sm font-medium text-foreground text-center">
              {feature.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FeatureIcons;

export const FeatureIconsCode = `import { motion } from "framer-motion";
import { Cloud, Database, Lock, Zap, Globe2, Puzzle, GitBranch, Terminal } from "lucide-react";

const features = [
  { icon: Cloud, label: "Cloud Native" },
  { icon: Database, label: "Databases" },
  { icon: Lock, label: "Security" },
  // ... more features
];

const FeatureIcons = () => (
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
    {features.map((feature, index) => (
      <motion.div
        key={feature.label}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.05 }}
        className="flex flex-col items-center p-6 rounded-2xl border bg-card hover:bg-muted/50 group"
      >
        <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center mb-3">
          <feature.icon className="w-7 h-7 text-muted-foreground group-hover:text-primary" />
        </div>
        <span className="text-sm font-medium">{feature.label}</span>
      </motion.div>
    ))}
  </div>
);`;
