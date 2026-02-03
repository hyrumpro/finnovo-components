import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

const plans = [
  {
    name: "Starter",
    monthlyPrice: 19,
    yearlyPrice: 190,
    description: "Perfect for individuals and small projects",
    features: [
      "5 projects",
      "10GB storage",
      "Basic analytics",
      "Email support",
      "API access",
    ],
    popular: false,
  },
  {
    name: "Professional",
    monthlyPrice: 49,
    yearlyPrice: 490,
    description: "Best for growing teams and businesses",
    features: [
      "Unlimited projects",
      "100GB storage",
      "Advanced analytics",
      "Priority support",
      "API access",
      "Custom integrations",
      "Team collaboration",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    monthlyPrice: 99,
    yearlyPrice: 990,
    description: "For large organizations with custom needs",
    features: [
      "Everything in Professional",
      "Unlimited storage",
      "Custom analytics",
      "24/7 phone support",
      "Dedicated account manager",
      "SSO & SAML",
      "Custom contracts",
      "On-premise option",
    ],
    popular: false,
  },
];

const PricingToggle = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
          <Sparkles className="w-3 h-3 mr-1" />
          Simple Pricing
        </Badge>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Choose your plan
        </h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Start free and scale as you grow. All plans include a 14-day free trial.
        </p>

        {/* Toggle */}
        <div className="inline-flex items-center gap-3 bg-muted/50 rounded-full p-1.5 border border-border">
          <span className={`text-sm px-3 py-1 rounded-full transition-colors ${!isYearly ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"}`}>
            Monthly
          </span>
          <Switch checked={isYearly} onCheckedChange={setIsYearly} />
          <span className={`text-sm px-3 py-1 rounded-full transition-colors ${isYearly ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"}`}>
            Yearly
            <Badge className="ml-2 bg-green-500/10 text-green-500 border-0 text-[10px]">
              Save 20%
            </Badge>
          </span>
        </div>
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
                ? "border-primary bg-gradient-to-b from-primary/5 to-transparent shadow-xl shadow-primary/10"
                : "border-border bg-card"
            }`}
          >
            {plan.popular && (
              <Badge className="absolute -top-3 right-6 bg-primary text-primary-foreground">
                Most Popular
              </Badge>
            )}

            <h3 className="text-xl font-semibold text-foreground mb-2">{plan.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>

            <div className="mb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={isYearly ? "yearly" : "monthly"}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-4xl font-bold text-foreground">
                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-muted-foreground">/{isYearly ? "year" : "month"}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              variant={plan.popular ? "default" : "outline"}
              className={`w-full ${!plan.popular ? "bg-secondary text-secondary-foreground hover:bg-accent" : ""}`}
            >
              Get Started
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PricingToggle;

export const PricingToggleCode = `import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const plans = [
  { name: "Starter", monthlyPrice: 19, yearlyPrice: 190, features: [...], popular: false },
  { name: "Professional", monthlyPrice: 49, yearlyPrice: 490, features: [...], popular: true },
  { name: "Enterprise", monthlyPrice: 99, yearlyPrice: 990, features: [...], popular: false },
];

const PricingToggle = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div>
      {/* Toggle */}
      <div className="inline-flex items-center gap-3 bg-muted/50 rounded-full p-1.5">
        <span className={!isYearly ? "bg-background shadow-sm" : ""}>Monthly</span>
        <Switch checked={isYearly} onCheckedChange={setIsYearly} />
        <span className={isYearly ? "bg-background shadow-sm" : ""}>Yearly <Badge>Save 20%</Badge></span>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div className={\`rounded-2xl border p-6 \${plan.popular ? "border-primary" : ""}\`}>
            <AnimatePresence mode="wait">
              <motion.div key={isYearly ? "yearly" : "monthly"} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <span className="text-4xl font-bold">\${isYearly ? plan.yearlyPrice : plan.monthlyPrice}</span>
              </motion.div>
            </AnimatePresence>
            {/* Features list and CTA */}
          </div>
        ))}
      </div>
    </div>
  );
};`;
