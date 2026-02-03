import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "Free forever for personal use",
    cta: "Start for free",
    variant: "outline" as const,
  },
  {
    name: "Team",
    price: "$12",
    description: "Per user/month, billed annually",
    cta: "Start trial",
    variant: "default" as const,
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored for your organization",
    cta: "Talk to sales",
    variant: "outline" as const,
  },
];

const PricingMinimal = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Simple, transparent pricing
        </h2>
        <p className="text-muted-foreground">
          No surprises. No hidden fees. Start free, upgrade when ready.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className={`relative p-8 rounded-2xl border transition-all duration-300 hover:border-primary/50 ${
              plan.highlight
                ? "bg-primary/5 border-primary/30"
                : "bg-card border-border"
            }`}
          >
            <div className="text-center">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
                {plan.name}
              </h3>
              
              <div className="mb-4">
                <span className="text-5xl font-bold text-foreground">{plan.price}</span>
              </div>
              
              <p className="text-sm text-muted-foreground mb-8 min-h-[40px]">
                {plan.description}
              </p>

              <Button
                variant={plan.variant}
                className={`w-full gap-2 ${
                  plan.variant === "outline" ? "bg-secondary text-secondary-foreground hover:bg-accent" : ""
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PricingMinimal;

export const PricingMinimalCode = `import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  { name: "Starter", price: "$0", description: "Free forever", cta: "Start for free", variant: "outline" },
  { name: "Team", price: "$12", description: "Per user/month", cta: "Start trial", variant: "default", highlight: true },
  { name: "Enterprise", price: "Custom", description: "Tailored for you", cta: "Talk to sales", variant: "outline" },
];

const PricingMinimal = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {plans.map((plan, index) => (
      <motion.div
        key={plan.name}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className={\`p-8 rounded-2xl border \${plan.highlight ? "bg-primary/5 border-primary/30" : ""}\`}
      >
        <h3 className="text-sm uppercase tracking-wider">{plan.name}</h3>
        <span className="text-5xl font-bold">{plan.price}</span>
        <p className="text-muted-foreground">{plan.description}</p>
        <Button variant={plan.variant} className="w-full gap-2">
          {plan.cta}
          <ArrowRight className="w-4 h-4" />
        </Button>
      </motion.div>
    ))}
  </div>
);`;
