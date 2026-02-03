import { motion } from "framer-motion";
import { Check, ArrowRight, Zap, Shield, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Hobby",
    icon: Zap,
    price: "Free",
    description: "For personal projects and learning",
    features: [
      "1 workspace",
      "Basic templates",
      "Community support",
      "1GB storage",
    ],
    gradient: "from-blue-500 to-cyan-400",
    buttonVariant: "outline" as const,
  },
  {
    name: "Pro",
    icon: Rocket,
    price: "$29",
    description: "For professionals and small teams",
    features: [
      "Unlimited workspaces",
      "Premium templates",
      "Priority support",
      "100GB storage",
      "Advanced analytics",
      "API access",
    ],
    gradient: "from-primary to-orange-400",
    buttonVariant: "default" as const,
    popular: true,
  },
  {
    name: "Business",
    icon: Shield,
    price: "$79",
    description: "For growing businesses",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "SSO & SAML",
      "Audit logs",
      "Custom contracts",
      "Dedicated support",
    ],
    gradient: "from-purple-500 to-pink-400",
    buttonVariant: "outline" as const,
  },
];

const PricingGradient = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-8">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-orange-400/20 text-primary text-sm font-medium mb-4 border border-primary/20"
        >
          <Rocket className="w-4 h-4" />
          Launch Special
        </motion.div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Invest in your growth
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Choose a plan that works for you. Upgrade or downgrade anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            className={`relative rounded-3xl p-[1px] ${
              plan.popular ? `bg-gradient-to-b ${plan.gradient}` : ""
            }`}
          >
            <div className={`h-full rounded-3xl p-6 flex flex-col ${
              plan.popular ? "bg-card" : "bg-card border border-border"
            }`}>
              {/* Icon with gradient background */}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${plan.gradient} p-0.5 mb-4`}>
                <div className="w-full h-full rounded-[14px] bg-card flex items-center justify-center">
                  <plan.icon className={`w-5 h-5 bg-gradient-to-br ${plan.gradient} bg-clip-text`} style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text' }} />
                </div>
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-1">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                {plan.price !== "Free" && <span className="text-muted-foreground">/month</span>}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${plan.gradient} flex items-center justify-center shrink-0`}>
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.buttonVariant}
                className={`w-full gap-2 ${
                  plan.popular 
                    ? `bg-gradient-to-r ${plan.gradient} text-white border-0 hover:opacity-90` 
                    : "bg-secondary text-secondary-foreground hover:bg-accent"
                }`}
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PricingGradient;

export const PricingGradientCode = `import { motion } from "framer-motion";
import { Check, ArrowRight, Zap, Shield, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  { name: "Hobby", icon: Zap, price: "Free", gradient: "from-blue-500 to-cyan-400", features: [...] },
  { name: "Pro", icon: Rocket, price: "$29", gradient: "from-primary to-orange-400", popular: true, features: [...] },
  { name: "Business", icon: Shield, price: "$79", gradient: "from-purple-500 to-pink-400", features: [...] },
];

const PricingGradient = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {plans.map((plan, index) => (
      <motion.div
        key={plan.name}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={\`rounded-3xl p-[1px] \${plan.popular ? \`bg-gradient-to-b \${plan.gradient}\` : ""}\`}
      >
        <div className="h-full rounded-3xl p-6 bg-card flex flex-col">
          <div className={\`w-12 h-12 rounded-2xl bg-gradient-to-br \${plan.gradient}\`}>
            <plan.icon className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-semibold">{plan.name}</h3>
          <span className="text-4xl font-bold">{plan.price}</span>
          <ul className="space-y-3">
            {plan.features.map((f) => (
              <li key={f} className="flex gap-3">
                <Check className={\`w-4 h-4 bg-gradient-to-br \${plan.gradient}\`} />{f}
              </li>
            ))}
          </ul>
          <Button className={\`bg-gradient-to-r \${plan.gradient}\`}>Get Started</Button>
        </div>
      </motion.div>
    ))}
  </div>
);`;
