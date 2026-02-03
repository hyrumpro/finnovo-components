import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  "Unlimited projects and collaborators",
  "Advanced analytics and reporting",
  "Priority customer support 24/7",
  "Custom integrations and webhooks",
  "SOC 2 Type II compliance",
  "99.99% uptime SLA guarantee",
];

const FeatureList = () => {
  return (
    <div className="w-full max-w-3xl mx-auto p-6 md:p-8">
      <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-3xl border border-border p-8 md:p-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Everything you need
            </h2>
            <p className="text-muted-foreground mb-6">
              Get access to all features with our Pro plan.
            </p>

            <ul className="space-y-3">
              {features.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="text-center md:text-right">
              <div className="text-4xl font-bold text-foreground">$29</div>
              <div className="text-sm text-muted-foreground">per month</div>
            </div>
            <Button size="lg" className="gap-2 w-full md:w-auto">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureList;

export const FeatureListCode = `import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  "Unlimited projects and collaborators",
  "Advanced analytics and reporting",
  "Priority customer support 24/7",
  // ... more features
];

const FeatureList = () => (
  <div className="bg-gradient-to-br from-primary/10 to-transparent rounded-3xl border p-10">
    <div className="flex flex-col md:flex-row md:justify-between gap-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Everything you need</h2>
        <ul className="space-y-3">
          {features.map((feature, i) => (
            <motion.li
              key={feature}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3"
            >
              <Check className="w-4 h-4 text-primary" />
              <span>{feature}</span>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="text-center">
        <div className="text-4xl font-bold">$29</div>
        <Button size="lg">Get Started <ArrowRight /></Button>
      </div>
    </div>
  </div>
);`;
