import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Basic",
    price: "Free",
    tagline: "For hobbyists",
    features: {
      projects: "3 projects",
      storage: "1GB",
      support: "Community",
      analytics: false,
      api: false,
      team: false,
    },
  },
  {
    name: "Pro",
    price: "$19",
    tagline: "For professionals",
    popular: true,
    features: {
      projects: "Unlimited",
      storage: "50GB",
      support: "Priority",
      analytics: true,
      api: true,
      team: false,
    },
  },
  {
    name: "Team",
    price: "$49",
    tagline: "For organizations",
    features: {
      projects: "Unlimited",
      storage: "500GB",
      support: "Dedicated",
      analytics: true,
      api: true,
      team: true,
    },
  },
];

const featureLabels = {
  projects: "Projects",
  storage: "Storage",
  support: "Support",
  analytics: "Analytics",
  api: "API Access",
  team: "Team Features",
};

const PricingMinimalist = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-light text-foreground mb-4 tracking-tight"
        >
          Simple, transparent pricing
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground text-lg"
        >
          No surprises. No hidden fees.
        </motion.p>
      </div>

      {/* Mobile/Tablet view - Stacked cards */}
      <div className="lg:hidden space-y-6">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`rounded-2xl border p-6 ${
              plan.popular 
                ? "border-primary bg-primary/5" 
                : "border-border bg-card"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.tagline}</p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                {plan.price !== "Free" && <span className="text-muted-foreground">/mo</span>}
              </div>
            </div>

            <div className="space-y-2 mb-6">
              {Object.entries(plan.features).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                  <span className="text-sm text-muted-foreground">{featureLabels[key as keyof typeof featureLabels]}</span>
                  <span className="text-sm text-foreground font-medium">
                    {typeof value === "boolean" ? (
                      value ? <Check className="w-4 h-4 text-primary" /> : <Minus className="w-4 h-4 text-muted-foreground/50" />
                    ) : (
                      value
                    )}
                  </span>
                </div>
              ))}
            </div>

            <Button 
              variant={plan.popular ? "default" : "outline"}
              className={`w-full ${!plan.popular ? "bg-secondary text-secondary-foreground hover:bg-accent" : ""}`}
            >
              {plan.price === "Free" ? "Get Started" : "Subscribe"}
            </Button>
          </motion.div>
        ))}
      </div>

      {/* Desktop view - Table layout */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="hidden lg:block"
      >
        <div className="rounded-2xl border border-border overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-4 bg-muted/30">
            <div className="p-6 border-r border-border">
              <span className="text-sm font-medium text-muted-foreground">Compare plans</span>
            </div>
            {plans.map((plan) => (
              <div 
                key={plan.name} 
                className={`p-6 text-center border-r border-border last:border-r-0 ${
                  plan.popular ? "bg-primary/5" : ""
                }`}
              >
                {plan.popular && (
                  <span className="inline-block px-3 py-1 mb-2 text-xs font-medium text-primary bg-primary/10 rounded-full">
                    Popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{plan.tagline}</p>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  {plan.price !== "Free" && <span className="text-muted-foreground">/mo</span>}
                </div>
              </div>
            ))}
          </div>

          {/* Feature rows */}
          {Object.keys(featureLabels).map((key, idx) => (
            <div 
              key={key} 
              className={`grid grid-cols-4 ${idx % 2 === 0 ? "bg-card" : "bg-muted/10"}`}
            >
              <div className="p-4 border-r border-border flex items-center">
                <span className="text-sm text-foreground">{featureLabels[key as keyof typeof featureLabels]}</span>
              </div>
              {plans.map((plan) => {
                const value = plan.features[key as keyof typeof plan.features];
                return (
                  <div 
                    key={`${plan.name}-${key}`} 
                    className={`p-4 text-center border-r border-border last:border-r-0 flex items-center justify-center ${
                      plan.popular ? "bg-primary/5" : ""
                    }`}
                  >
                    {typeof value === "boolean" ? (
                      value ? (
                        <Check className="w-5 h-5 text-primary" />
                      ) : (
                        <Minus className="w-5 h-5 text-muted-foreground/30" />
                      )
                    ) : (
                      <span className="text-sm font-medium text-foreground">{value}</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          {/* CTA row */}
          <div className="grid grid-cols-4 bg-muted/30 border-t border-border">
            <div className="p-6 border-r border-border" />
            {plans.map((plan) => (
              <div 
                key={`cta-${plan.name}`} 
                className={`p-6 text-center border-r border-border last:border-r-0 ${
                  plan.popular ? "bg-primary/5" : ""
                }`}
              >
                <Button 
                  variant={plan.popular ? "default" : "outline"}
                  className={`${!plan.popular ? "bg-secondary text-secondary-foreground hover:bg-accent" : ""}`}
                >
                  {plan.price === "Free" ? "Get Started" : "Subscribe"}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PricingMinimalist;

export const PricingMinimalistCode = `import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  { name: "Basic", price: "Free", tagline: "For hobbyists", features: { projects: "3", storage: "1GB", ... } },
  { name: "Pro", price: "$19", tagline: "For professionals", popular: true, features: { ... } },
  { name: "Team", price: "$49", tagline: "For organizations", features: { ... } },
];

const PricingMinimalist = () => (
  <div className="rounded-2xl border overflow-hidden">
    {/* Header */}
    <div className="grid grid-cols-4 bg-muted/30">
      <div className="p-6 border-r">Compare plans</div>
      {plans.map((plan) => (
        <div key={plan.name} className="p-6 text-center">
          <h3 className="font-semibold">{plan.name}</h3>
          <span className="text-4xl font-bold">{plan.price}</span>
        </div>
      ))}
    </div>
    
    {/* Feature rows */}
    {Object.keys(featureLabels).map((key) => (
      <div key={key} className="grid grid-cols-4">
        <div className="p-4 border-r">{featureLabels[key]}</div>
        {plans.map((plan) => (
          <div key={\`\${plan.name}-\${key}\`} className="p-4 text-center">
            {typeof value === "boolean" ? (value ? <Check /> : <Minus />) : value}
          </div>
        ))}
      </div>
    ))}
    
    {/* CTA row */}
    <div className="grid grid-cols-4">
      <div className="p-6 border-r" />
      {plans.map((plan) => (
        <div key={\`cta-\${plan.name}\`} className="p-6 text-center">
          <Button variant={plan.popular ? "default" : "outline"}>Subscribe</Button>
        </div>
      ))}
    </div>
  </div>
);`;
