import { motion } from "framer-motion";
import { Rocket, Target, Trophy, Star } from "lucide-react";

const steps = [
  {
    icon: Rocket,
    title: "Quick Setup",
    description: "Get started in minutes with our intuitive onboarding process.",
    color: "bg-blue-500",
  },
  {
    icon: Target,
    title: "Define Goals",
    description: "Set clear objectives and track your progress in real-time.",
    color: "bg-emerald-500",
  },
  {
    icon: Trophy,
    title: "Achieve Results",
    description: "Watch your productivity soar with our proven methodology.",
    color: "bg-amber-500",
  },
  {
    icon: Star,
    title: "Scale Success",
    description: "Expand your operations with enterprise-grade tools.",
    color: "bg-purple-500",
  },
];

const FeatureTimeline = () => {
  return (
    <div className="w-full max-w-3xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          How it works
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Four simple steps to transform your workflow.
        </p>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden sm:block" />

        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="relative flex gap-6 items-start"
            >
              {/* Icon */}
              <div className="relative z-10 flex-shrink-0">
                <div
                  className={`w-12 h-12 rounded-full ${step.color} flex items-center justify-center shadow-lg`}
                >
                  <step.icon className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pb-8 border-b border-border last:border-0 last:pb-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Step {index + 1}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureTimeline;

export const FeatureTimelineCode = `import { motion } from "framer-motion";
import { Rocket, Target, Trophy, Star } from "lucide-react";

const steps = [
  { icon: Rocket, title: "Quick Setup", description: "Get started in minutes...", color: "bg-blue-500" },
  { icon: Target, title: "Define Goals", description: "Set clear objectives...", color: "bg-emerald-500" },
  { icon: Trophy, title: "Achieve Results", description: "Watch your productivity...", color: "bg-amber-500" },
  { icon: Star, title: "Scale Success", description: "Expand your operations...", color: "bg-purple-500" },
];

const FeatureTimeline = () => (
  <div className="relative">
    <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />
    <div className="space-y-8">
      {steps.map((step, index) => (
        <motion.div
          key={step.title}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.15 }}
          className="flex gap-6"
        >
          <div className={\`w-12 h-12 rounded-full \${step.color} flex items-center justify-center\`}>
            <step.icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-xs uppercase">Step {index + 1}</span>
            <h3 className="font-semibold">{step.title}</h3>
            <p className="text-muted-foreground">{step.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);`;
