import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisons = [
  { feature: "Unlimited Projects", us: true, others: false },
  { feature: "Real-time Collaboration", us: true, others: false },
  { feature: "Custom Domains", us: true, others: true },
  { feature: "Analytics Dashboard", us: true, others: true },
  { feature: "Priority Support", us: true, others: false },
  { feature: "API Access", us: true, others: false },
  { feature: "White Labeling", us: true, others: false },
];

const FeatureComparison = () => {
  return (
    <div className="w-full max-w-3xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          See the difference
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Compare our features with other solutions.
        </p>
      </div>

      <div className="rounded-2xl border border-border overflow-hidden bg-card">
        {/* Header */}
        <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 border-b border-border">
          <div className="text-sm font-medium text-foreground">Feature</div>
          <div className="text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Our Product
            </span>
          </div>
          <div className="text-center text-sm text-muted-foreground">Others</div>
        </div>

        {/* Rows */}
        {comparisons.map((item, index) => (
          <motion.div
            key={item.feature}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="grid grid-cols-3 gap-4 p-4 border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
          >
            <div className="text-sm text-foreground">{item.feature}</div>
            <div className="flex justify-center">
              {item.us ? (
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-green-500" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                  <X className="w-4 h-4 text-muted-foreground" />
                </div>
              )}
            </div>
            <div className="flex justify-center">
              {item.others ? (
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-green-500" />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                  <X className="w-4 h-4 text-muted-foreground" />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FeatureComparison;

export const FeatureComparisonCode = `import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisons = [
  { feature: "Unlimited Projects", us: true, others: false },
  { feature: "Real-time Collaboration", us: true, others: false },
  { feature: "Custom Domains", us: true, others: true },
  // ... more comparisons
];

const FeatureComparison = () => (
  <div className="rounded-2xl border overflow-hidden bg-card">
    <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 border-b">
      <div className="font-medium">Feature</div>
      <div className="text-center">
        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary">Our Product</span>
      </div>
      <div className="text-center text-muted-foreground">Others</div>
    </div>
    {comparisons.map((item, index) => (
      <motion.div
        key={item.feature}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05 }}
        className="grid grid-cols-3 gap-4 p-4 border-b last:border-0"
      >
        <div>{item.feature}</div>
        <div className="flex justify-center">
          {item.us ? <Check className="text-green-500" /> : <X className="text-muted-foreground" />}
        </div>
        <div className="flex justify-center">
          {item.others ? <Check className="text-green-500" /> : <X className="text-muted-foreground" />}
        </div>
      </motion.div>
    ))}
  </div>
);`;
