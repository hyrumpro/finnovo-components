import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  "Unlimited projects",
  "Priority support 24/7",
  "Advanced analytics",
  "Custom integrations",
];

const CtaSplit = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid md:grid-cols-2 gap-8 md:gap-12 items-center rounded-2xl border border-border bg-card p-8 md:p-12"
      >
        {/* Left content */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Upgrade to Pro and unlock everything
          </h2>
          <p className="text-muted-foreground mb-6 text-sm md:text-base">
            Get the full experience with our premium features designed for teams that want to move fast.
          </p>
          
          <ul className="space-y-3 mb-8">
            {features.map((feature, i) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.1 }}
                className="flex items-center gap-3 text-sm text-foreground"
              >
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                {feature}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Right content - Pricing card */}
        <div className="bg-muted/50 rounded-xl p-6 md:p-8 text-center">
          <p className="text-sm text-muted-foreground mb-2">Starting at</p>
          <div className="flex items-baseline justify-center gap-1 mb-4">
            <span className="text-4xl md:text-5xl font-bold text-foreground">$29</span>
            <span className="text-muted-foreground">/month</span>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Billed annually. Cancel anytime.
          </p>
          <Button size="lg" className="w-full gap-2">
            Upgrade Now
            <ArrowRight className="w-4 h-4" />
          </Button>
          <p className="text-xs text-muted-foreground mt-4">
            30-day money-back guarantee
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default CtaSplit;

export const CtaSplitCode = `import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = ["Unlimited projects", "Priority support 24/7", "Advanced analytics", "Custom integrations"];

const CtaSplit = () => (
  <div className="grid md:grid-cols-2 gap-12 items-center rounded-2xl border bg-card p-12">
    <div>
      <h2 className="text-3xl font-bold mb-4">Upgrade to Pro and unlock everything</h2>
      <p className="text-muted-foreground mb-6">Get the full experience with premium features.</p>
      <ul className="space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-sm">
            <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
              <Check className="w-3 h-3 text-primary" />
            </div>
            {feature}
          </li>
        ))}
      </ul>
    </div>

    <div className="bg-muted/50 rounded-xl p-8 text-center">
      <p className="text-sm text-muted-foreground mb-2">Starting at</p>
      <div className="flex items-baseline justify-center gap-1 mb-4">
        <span className="text-5xl font-bold">$29</span>
        <span className="text-muted-foreground">/month</span>
      </div>
      <Button size="lg" className="w-full gap-2">Upgrade Now <ArrowRight className="w-4 h-4" /></Button>
    </div>
  </div>
);`;
