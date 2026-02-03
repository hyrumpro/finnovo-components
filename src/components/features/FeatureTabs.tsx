import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Code, Rocket, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  {
    id: "design",
    icon: Palette,
    label: "Design",
    title: "Beautiful by Default",
    description: "Craft stunning interfaces with our extensive component library. Pre-built themes and customizable design tokens make branding effortless.",
    features: ["100+ Components", "Dark/Light Modes", "Custom Themes", "Figma Kit"],
  },
  {
    id: "develop",
    icon: Code,
    label: "Develop",
    title: "Developer Experience",
    description: "Write less boilerplate and ship faster. TypeScript support, hot reloading, and intelligent autocomplete boost your productivity.",
    features: ["TypeScript First", "Hot Module Reload", "Type Safety", "Auto Imports"],
  },
  {
    id: "deploy",
    icon: Rocket,
    label: "Deploy",
    title: "One-Click Deploy",
    description: "Push to production with confidence. Automatic previews, rollbacks, and zero-downtime deployments are built-in.",
    features: ["Preview Links", "Instant Rollback", "Edge CDN", "SSL Included"],
  },
  {
    id: "collaborate",
    icon: Users,
    label: "Collaborate",
    title: "Team Workflows",
    description: "Work together seamlessly with real-time collaboration, comments, and version history. Keep everyone aligned.",
    features: ["Real-time Sync", "Comments", "Version History", "Access Controls"],
  },
];

const FeatureTabs = () => {
  const [activeTab, setActiveTab] = useState("design");
  const activeContent = tabs.find((t) => t.id === activeTab);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Everything you need
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          A complete platform for building and shipping products.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
              activeTab === tab.id
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeContent && (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-border bg-card p-6 md:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {activeContent.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {activeContent.description}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {activeContent.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full md:w-48 h-32 rounded-xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent flex items-center justify-center">
                <activeContent.icon className="w-16 h-16 text-primary/50" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FeatureTabs;

export const FeatureTabsCode = `import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Code, Rocket, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "design", icon: Palette, label: "Design", title: "Beautiful by Default", description: "Craft stunning...", features: ["100+ Components", "Dark/Light Modes", "Custom Themes", "Figma Kit"] },
  // ... more tabs
];

const FeatureTabs = () => {
  const [activeTab, setActiveTab] = useState("design");
  const activeContent = tabs.find((t) => t.id === activeTab);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium",
              activeTab === tab.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}
          >
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="rounded-2xl border bg-card p-8"
        >
          <h3 className="text-xl font-bold mb-3">{activeContent.title}</h3>
          <p className="text-muted-foreground mb-6">{activeContent.description}</p>
          <div className="grid grid-cols-2 gap-3">
            {activeContent.features.map((f) => <div key={f}>• {f}</div>)}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};`;
