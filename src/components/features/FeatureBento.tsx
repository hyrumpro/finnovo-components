import { motion } from "framer-motion";
import { Sparkles, Lock, BarChart3, Layers, Code2, Palette } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered",
    description: "Smart suggestions and automated workflows powered by machine learning.",
    className: "sm:col-span-2 sm:row-span-2",
    iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
  },
  {
    icon: Lock,
    title: "Secure",
    description: "End-to-end encryption",
    className: "",
    iconBg: "bg-gradient-to-br from-emerald-500 to-green-600",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Real-time insights",
    className: "",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
  },
  {
    icon: Layers,
    title: "Modular",
    description: "Flexible architecture",
    className: "",
    iconBg: "bg-gradient-to-br from-orange-500 to-amber-600",
  },
  {
    icon: Code2,
    title: "Developer First",
    description: "Clean APIs",
    className: "",
    iconBg: "bg-gradient-to-br from-pink-500 to-rose-600",
  },
  {
    icon: Palette,
    title: "Customizable",
    description: "Make it yours with powerful theming options and white-labeling.",
    className: "sm:col-span-2",
    iconBg: "bg-gradient-to-br from-indigo-500 to-blue-600",
  },
];

const FeatureBento = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Built for modern teams
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          A complete toolkit designed to help you ship faster.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className={`${feature.className} p-5 rounded-2xl border border-border bg-card hover:bg-muted/50 transition-all duration-300 group`}
          >
            <div
              className={`w-10 h-10 rounded-lg ${feature.iconBg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}
            >
              <feature.icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FeatureBento;

export const FeatureBentoCode = `import { motion } from "framer-motion";
import { Sparkles, Lock, BarChart3, Layers, Code2, Palette } from "lucide-react";

const features = [
  { icon: Sparkles, title: "AI-Powered", description: "Smart suggestions...", className: "sm:col-span-2 sm:row-span-2", iconBg: "bg-gradient-to-br from-violet-500 to-purple-600" },
  { icon: Lock, title: "Secure", description: "End-to-end encryption", className: "", iconBg: "bg-gradient-to-br from-emerald-500 to-green-600" },
  // ... more features
];

const FeatureBento = () => (
  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
    {features.map((feature, index) => (
      <motion.div
        key={feature.title}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.05 }}
        className={\`\${feature.className} p-5 rounded-2xl border bg-card hover:bg-muted/50 group\`}
      >
        <div className={\`w-10 h-10 rounded-lg \${feature.iconBg} flex items-center justify-center mb-3\`}>
          <feature.icon className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-semibold mb-1">{feature.title}</h3>
        <p className="text-sm text-muted-foreground">{feature.description}</p>
      </motion.div>
    ))}
  </div>
);`;
