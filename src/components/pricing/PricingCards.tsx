import { motion } from "framer-motion";
import { Check, Star, Crown, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Basic",
    icon: Star,
    price: 9,
    description: "For individuals getting started",
    features: [
      "5 projects",
      "1GB storage",
      "Basic analytics",
      "Email support",
    ],
    color: "from-slate-500 to-slate-600",
  },
  {
    name: "Plus",
    icon: Crown,
    price: 29,
    description: "For growing teams",
    features: [
      "25 projects",
      "50GB storage",
      "Advanced analytics",
      "Priority support",
      "API access",
      "Custom domains",
    ],
    color: "from-primary to-orange-500",
    popular: true,
  },
  {
    name: "Premium",
    icon: Gem,
    price: 79,
    description: "For large organizations",
    features: [
      "Unlimited projects",
      "500GB storage",
      "Real-time analytics",
      "24/7 phone support",
      "Advanced API",
      "White-label",
      "Custom SLA",
    ],
    color: "from-violet-500 to-purple-600",
  },
];

const PricingCards = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-8">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Pricing
          </Badge>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-foreground mb-4"
        >
          Plans for every stage
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground max-w-xl mx-auto"
        >
          Whether you're just starting out or scaling up, we have a plan for you.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className={`relative rounded-3xl overflow-hidden ${
              plan.popular ? "md:-mt-4 md:mb-4" : ""
            }`}
          >
            {/* Gradient header */}
            <div className={`bg-gradient-to-r ${plan.color} p-6 text-white`}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <plan.icon className="w-5 h-5" />
                </div>
                {plan.popular && (
                  <Badge className="bg-white/20 text-white border-0 backdrop-blur">
                    Best Value
                  </Badge>
                )}
              </div>
              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-white/80 text-sm">{plan.description}</p>
              <div className="mt-4">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className="text-white/80">/month</span>
              </div>
            </div>

            {/* Features */}
            <div className="bg-card border border-t-0 border-border rounded-b-3xl p-6">
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "default" : "outline"}
                className={`w-full ${!plan.popular ? "bg-secondary text-secondary-foreground hover:bg-accent" : ""}`}
              >
                Choose {plan.name}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PricingCards;

export const PricingCardsCode = `import { motion } from "framer-motion";
import { Check, Star, Crown, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  { name: "Basic", icon: Star, price: 9, color: "from-slate-500 to-slate-600", features: [...] },
  { name: "Plus", icon: Crown, price: 29, color: "from-primary to-orange-500", popular: true, features: [...] },
  { name: "Premium", icon: Gem, price: 79, color: "from-violet-500 to-purple-600", features: [...] },
];

const PricingCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    {plans.map((plan, index) => (
      <motion.div
        key={plan.name}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.15 }}
        className={\`rounded-3xl overflow-hidden \${plan.popular ? "md:-mt-4" : ""}\`}
      >
        {/* Gradient header */}
        <div className={\`bg-gradient-to-r \${plan.color} p-6 text-white\`}>
          <plan.icon className="w-5 h-5" />
          <h3 className="text-xl font-bold">{plan.name}</h3>
          <span className="text-4xl font-bold">\${plan.price}</span>/month
        </div>

        {/* Features */}
        <div className="bg-card border p-6">
          <ul className="space-y-3">
            {plan.features.map((f) => <li key={f} className="flex gap-3"><Check />{f}</li>)}
          </ul>
          <Button className="w-full">Choose {plan.name}</Button>
        </div>
      </motion.div>
    ))}
  </div>
);`;
