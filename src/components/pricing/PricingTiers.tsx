import { motion } from "framer-motion";
import { Check, Users, Building, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const tiers = [
  {
    name: "Individuals",
    icon: Users,
    headline: "For solo creators",
    price: "$15",
    period: "/month",
    description: "Everything you need to get started with personal projects.",
    features: [
      "3 active projects",
      "Basic integrations",
      "Email support",
      "1 team seat",
    ],
    cta: "Get Started",
  },
  {
    name: "Teams",
    icon: Building,
    headline: "For growing teams",
    price: "$39",
    period: "/user/month",
    description: "Collaboration features for teams of all sizes.",
    features: [
      "Unlimited projects",
      "Advanced integrations",
      "Priority support",
      "Up to 20 seats",
      "Team analytics",
      "Shared resources",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Organizations",
    icon: Building2,
    headline: "For enterprises",
    price: "Custom",
    period: "",
    description: "Enterprise-grade features with custom pricing.",
    features: [
      "Everything in Teams",
      "Unlimited seats",
      "SSO & SCIM",
      "Audit logs",
      "Dedicated support",
      "Custom contracts",
      "On-premise available",
    ],
    cta: "Contact Sales",
  },
];

const PricingTiers = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-8">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
        >
          <Users className="w-4 h-4" />
          Flexible Plans
        </motion.div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Pricing that grows with you
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Start small and scale up. We have plans for individuals, teams, and large organizations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {tiers.map((tier, index) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className={`relative rounded-2xl border p-6 flex flex-col transition-shadow hover:shadow-xl ${
              tier.popular
                ? "border-primary shadow-lg shadow-primary/10 bg-gradient-to-b from-primary/5 to-transparent"
                : "border-border bg-card hover:border-primary/30"
            }`}
          >
            {tier.popular && (
              <Badge className="absolute -top-3 left-6 bg-primary text-primary-foreground">
                Most Popular
              </Badge>
            )}

            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                tier.popular ? "bg-primary/20" : "bg-muted"
              }`}>
                <tier.icon className={`w-5 h-5 ${tier.popular ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{tier.name}</h3>
                <p className="text-xs text-muted-foreground">{tier.headline}</p>
              </div>
            </div>

            <div className="mb-4">
              <span className="text-4xl font-bold text-foreground">{tier.price}</span>
              <span className="text-muted-foreground text-sm">{tier.period}</span>
            </div>

            <p className="text-sm text-muted-foreground mb-6">{tier.description}</p>

            <ul className="space-y-3 mb-8 flex-1">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check className={`w-4 h-4 shrink-0 ${tier.popular ? "text-primary" : "text-muted-foreground"}`} />
                  <span className="text-sm text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              variant={tier.popular ? "default" : "outline"}
              className={`w-full ${!tier.popular ? "bg-secondary text-secondary-foreground hover:bg-accent" : ""}`}
            >
              {tier.cta}
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PricingTiers;

export const PricingTiersCode = `import { motion } from "framer-motion";
import { Check, Users, Building, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const tiers = [
  { name: "Individuals", icon: Users, price: "$15", period: "/month", features: [...] },
  { name: "Teams", icon: Building, price: "$39", period: "/user/month", popular: true, features: [...] },
  { name: "Organizations", icon: Building2, price: "Custom", period: "", features: [...] },
];

const PricingTiers = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    {tiers.map((tier, index) => (
      <motion.div
        key={tier.name}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 }}
        className={\`rounded-2xl border p-6 \${tier.popular ? "border-primary shadow-lg" : ""}\`}
      >
        {tier.popular && <Badge>Most Popular</Badge>}
        <div className="flex items-center gap-3">
          <tier.icon className="w-5 h-5" />
          <h3 className="font-semibold">{tier.name}</h3>
        </div>
        <span className="text-4xl font-bold">{tier.price}</span>
        <ul className="space-y-3">
          {tier.features.map((f) => <li key={f} className="flex gap-3"><Check />{f}</li>)}
        </ul>
        <Button variant={tier.popular ? "default" : "outline"} className="w-full">{tier.cta}</Button>
      </motion.div>
    ))}
  </div>
);`;
