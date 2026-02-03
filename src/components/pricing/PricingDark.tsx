import { motion } from "framer-motion";
import { Check, Zap, Crown, Diamond, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Starter",
    icon: Zap,
    price: 12,
    description: "Perfect for side projects",
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconGradient: "from-emerald-400 to-teal-400",
    features: [
      "5 active projects",
      "10GB storage",
      "Basic analytics",
      "Email support",
    ],
  },
  {
    name: "Professional",
    icon: Crown,
    price: 39,
    description: "For growing businesses",
    gradient: "from-primary/20 to-orange-500/20",
    iconGradient: "from-primary to-orange-400",
    popular: true,
    features: [
      "Unlimited projects",
      "100GB storage",
      "Advanced analytics",
      "Priority support",
      "API access",
      "Custom domains",
    ],
  },
  {
    name: "Enterprise",
    icon: Diamond,
    price: 99,
    description: "For large organizations",
    gradient: "from-violet-500/20 to-purple-500/20",
    iconGradient: "from-violet-400 to-purple-400",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "SSO & SAML",
      "Audit logs",
      "Dedicated support",
      "Custom contracts",
      "On-premise option",
    ],
  },
];

const PricingDark = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-8">
      <div className="text-center mb-14">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 backdrop-blur">
            Pricing Plans
          </Badge>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-foreground mb-4"
        >
          Choose your plan
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground max-w-lg mx-auto text-lg"
        >
          Start building for free, then add a plan to go further.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className={`group relative rounded-3xl p-[1px] overflow-hidden ${
              plan.popular ? "md:-mt-4 md:mb-4" : ""
            }`}
          >
            {/* Animated border gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            <div className="absolute inset-0 bg-border opacity-100 group-hover:opacity-0 transition-opacity duration-500" />

            <div className="relative h-full rounded-[23px] bg-card p-6 flex flex-col">
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-px left-1/2 -translate-x-1/2">
                  <div className={`px-4 py-1 rounded-b-lg bg-gradient-to-r ${plan.iconGradient} text-white text-xs font-medium`}>
                    Most Popular
                  </div>
                </div>
              )}

              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.gradient} p-[1px] mb-6 ${plan.popular ? "mt-4" : ""}`}>
                <div className="w-full h-full rounded-[15px] bg-card flex items-center justify-center">
                  <plan.icon className={`w-6 h-6 bg-gradient-to-br ${plan.iconGradient}`} style={{ 
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }} />
                </div>
              </div>

              {/* Plan info */}
              <h3 className="text-xl font-bold text-foreground mb-1">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-foreground">${plan.price}</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${plan.gradient} flex items-center justify-center shrink-0`}>
                      <Check className="w-3 h-3 text-foreground" />
                    </div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                variant={plan.popular ? "default" : "outline"}
                className={`w-full gap-2 group/btn ${
                  plan.popular 
                    ? `bg-gradient-to-r ${plan.iconGradient} text-white border-0 hover:opacity-90`
                    : "bg-secondary text-secondary-foreground hover:bg-accent"
                }`}
              >
                Get Started
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PricingDark;

export const PricingDarkCode = `import { motion } from "framer-motion";
import { Check, Zap, Crown, Diamond, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  { name: "Starter", icon: Zap, price: 12, gradient: "from-emerald-500/20 to-teal-500/20", features: [...] },
  { name: "Professional", icon: Crown, price: 39, gradient: "from-primary/20 to-orange-500/20", popular: true, features: [...] },
  { name: "Enterprise", icon: Diamond, price: 99, gradient: "from-violet-500/20 to-purple-500/20", features: [...] },
];

const PricingDark = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {plans.map((plan, index) => (
      <motion.div
        key={plan.name}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -8 }}
        className="group relative rounded-3xl p-[1px] overflow-hidden"
      >
        {/* Animated border gradient */}
        <div className={\`absolute inset-0 bg-gradient-to-br \${plan.gradient} opacity-0 group-hover:opacity-100\`} />
        
        <div className="relative rounded-[23px] bg-card p-6 flex flex-col">
          <plan.icon className="w-6 h-6" />
          <h3 className="text-xl font-bold">{plan.name}</h3>
          <span className="text-5xl font-bold">\${plan.price}</span>/mo
          <ul className="space-y-3">
            {plan.features.map((f) => <li key={f}><Check />{f}</li>)}
          </ul>
          <Button className={\`bg-gradient-to-r \${plan.iconGradient}\`}>Get Started</Button>
        </div>
      </motion.div>
    ))}
  </div>
);`;
