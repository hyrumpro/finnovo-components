import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For individuals exploring the platform",
    features: ["2 projects", "Basic analytics", "Community support"],
    cta: "Get Started",
    variant: "outline" as const,
  },
  {
    name: "Pro",
    price: "$24",
    period: "/month",
    description: "For professionals who need more",
    features: ["Unlimited projects", "Advanced analytics", "Priority support", "Custom domains"],
    cta: "Start Free Trial",
    variant: "default" as const,
    popular: true,
  },
  {
    name: "Team",
    price: "$79",
    period: "/month",
    description: "For teams collaborating together",
    features: ["Everything in Pro", "Team workspaces", "Admin controls", "SSO", "Audit logs"],
    cta: "Contact Sales",
    variant: "outline" as const,
  },
];

const PricingHorizontal = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-8">
      <div className="text-center mb-12">
        <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
          Simple Pricing
        </Badge>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Start free, scale as you grow
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          No hidden fees. Upgrade or downgrade anytime.
        </p>
      </div>

      <div className="space-y-4">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`relative rounded-2xl border p-6 transition-all hover:shadow-lg ${
              plan.popular
                ? "border-primary bg-gradient-to-r from-primary/5 via-transparent to-primary/5"
                : "border-border bg-card hover:border-primary/50"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 right-6">
                <Badge className="bg-primary text-primary-foreground gap-1">
                  <Sparkles className="w-3 h-3" />
                  Most Popular
                </Badge>
              </div>
            )}

            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              {/* Plan info */}
              <div className="lg:w-48 shrink-0">
                <h3 className="text-xl font-bold text-foreground mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 hidden lg:block">
                  {plan.description}
                </p>
              </div>

              {/* Features */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50"
                    >
                      <Check className={`w-3.5 h-3.5 ${plan.popular ? "text-primary" : "text-muted-foreground"}`} />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="lg:w-40 shrink-0">
                <Button
                  variant={plan.variant}
                  className={`w-full gap-2 ${
                    plan.variant === "outline" 
                      ? "bg-secondary text-secondary-foreground hover:bg-accent" 
                      : ""
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trust badges */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
        <div className="flex items-center gap-2 text-sm">
          <Check className="w-4 h-4 text-primary" />
          <span>14-day free trial</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Check className="w-4 h-4 text-primary" />
          <span>No credit card required</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Check className="w-4 h-4 text-primary" />
          <span>Cancel anytime</span>
        </div>
      </div>
    </div>
  );
};

export default PricingHorizontal;

export const PricingHorizontalCode = `import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  { name: "Free", price: "$0", period: "forever", features: [...], variant: "outline" },
  { name: "Pro", price: "$24", period: "/month", popular: true, features: [...], variant: "default" },
  { name: "Team", price: "$79", period: "/month", features: [...], variant: "outline" },
];

const PricingHorizontal = () => (
  <div className="space-y-4">
    {plans.map((plan, index) => (
      <motion.div
        key={plan.name}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={\`rounded-2xl border p-6 \${plan.popular ? "border-primary" : ""}\`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          <div className="lg:w-48">
            <h3 className="text-xl font-bold">{plan.name}</h3>
            <span className="text-3xl font-bold">{plan.price}</span>
          </div>
          <div className="flex-1 flex flex-wrap gap-3">
            {plan.features.map((f) => (
              <div key={f} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50">
                <Check className="w-3.5 h-3.5" />{f}
              </div>
            ))}
          </div>
          <Button variant={plan.variant} className="gap-2">{plan.cta}<ArrowRight /></Button>
        </div>
      </motion.div>
    ))}
  </div>
);`;
