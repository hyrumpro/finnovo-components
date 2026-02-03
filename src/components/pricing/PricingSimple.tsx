import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Free Starter",
    description: "Everything you need to explore the future of AI automation",
    price: "$0",
    period: "/month",
    features: [
      "Create up to 3 AI agents",
      "Access to foundation models",
      "100 messages per month",
      "Real-time performance tracking",
      "Active community forum access",
    ],
    cta: "Get started",
    popular: false,
  },
  {
    name: "Pro Team",
    description: "Unlock the full potential with advanced capabilities",
    price: "$29",
    period: "/month",
    features: [
      "Scale to 25 specialized AI agents",
      "Premium models with GPT-4 access",
      "Unlimited messaging & interactions",
      "Comprehensive analytics dashboard",
      "Priority email support",
      "Custom workflow integrations",
      "Collaborative team workspace",
    ],
    cta: "If you need more",
    popular: true,
  },
  {
    name: "Enterprise Suite",
    description: "Maximum security, control, and customization for organizations",
    price: "$99",
    period: "/month",
    features: [
      "Unlimited AI agent deployment",
      "Exclusive early access to new models",
      "Unrestricted messaging capability",
      "Custom model training & fine-tuning",
      "Advanced API access & webhooks",
      "Dedicated success manager",
      "Private cloud or on-premise options",
      "Enterprise-grade security & SSO",
      "Custom SLA with 99.9% uptime guarantee",
    ],
    cta: "Contact sales",
    popular: false,
  },
];

const PricingSimple = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Unleash the full potential of{" "}
          <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            Agents
          </span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Choose the plan that fits your vision. From startups to enterprises, we scale with your
          ambitions — transparent pricing, no hidden fees.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`relative rounded-2xl border p-6 flex flex-col ${
              plan.popular
                ? "border-primary/50 bg-card shadow-lg shadow-primary/5"
                : "border-border bg-card"
            }`}
          >
            {plan.popular && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-muted text-muted-foreground border border-border text-xs">
                Most Popular
              </Badge>
            )}

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-1">{plan.name}</h3>
              <p className="text-sm text-muted-foreground">{plan.description}</p>
            </div>

            <div className="mb-6">
              <span className="text-4xl font-bold text-foreground">{plan.price}</span>
              <span className="text-muted-foreground">{plan.period}</span>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              variant={plan.popular ? "default" : "outline"}
              className={`w-full gap-2 ${
                !plan.popular ? "bg-secondary text-secondary-foreground hover:bg-accent" : ""
              }`}
            >
              {plan.cta}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        ))}
      </div>

      {/* CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="mt-12 rounded-2xl border border-border bg-card p-6 flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <span className="text-muted-foreground">Not finding what you need?</span>
        <Button variant="outline" className="gap-2 bg-secondary text-secondary-foreground hover:bg-accent">
          Book a call with us
          <ArrowRight className="w-4 h-4" />
        </Button>
      </motion.div>
    </div>
  );
};

export default PricingSimple;

export const PricingSimpleCode = `import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Free Starter",
    price: "$0",
    period: "/month",
    features: ["Create up to 3 AI agents", "Access to foundation models", ...],
    cta: "Get started",
    popular: false,
  },
  {
    name: "Pro Team",
    price: "$29",
    period: "/month",
    features: ["Scale to 25 specialized AI agents", "Premium models with GPT-4", ...],
    cta: "If you need more",
    popular: true,
  },
  // ... Enterprise plan
];

const PricingSimple = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {plans.map((plan, index) => (
      <motion.div
        key={plan.name}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className={\`relative rounded-2xl border p-6 \${plan.popular ? "border-primary/50" : ""}\`}
      >
        {plan.popular && <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>}
        <h3 className="text-lg font-semibold">{plan.name}</h3>
        <div className="text-4xl font-bold">{plan.price}<span className="text-muted-foreground">{plan.period}</span></div>
        <ul className="space-y-3">
          {plan.features.map((f) => <li key={f} className="flex gap-3"><Check className="w-4 h-4" />{f}</li>)}
        </ul>
        <Button variant={plan.popular ? "default" : "outline"} className="w-full">{plan.cta}</Button>
      </motion.div>
    ))}
  </div>
);`;
