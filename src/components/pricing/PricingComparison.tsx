import { motion } from "framer-motion";
import { Check, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  { name: "Projects", free: "3", pro: "Unlimited", enterprise: "Unlimited" },
  { name: "Storage", free: "1GB", pro: "100GB", enterprise: "Unlimited" },
  { name: "Team members", free: "1", pro: "10", enterprise: "Unlimited" },
  { name: "API access", free: false, pro: true, enterprise: true },
  { name: "Priority support", free: false, pro: true, enterprise: true },
  { name: "Custom integrations", free: false, pro: true, enterprise: true },
  { name: "SSO & SAML", free: false, pro: false, enterprise: true },
  { name: "Dedicated manager", free: false, pro: false, enterprise: true },
  { name: "SLA guarantee", free: false, pro: false, enterprise: true },
];

const plans = [
  { name: "Free", price: "$0", period: "/month" },
  { name: "Pro", price: "$49", period: "/month", popular: true },
  { name: "Enterprise", price: "$199", period: "/month" },
];

const PricingComparison = () => {
  const renderValue = (value: boolean | string) => {
    if (typeof value === "boolean") {
      return value ? (
        <Check className="w-5 h-5 text-green-500" />
      ) : (
        <X className="w-5 h-5 text-muted-foreground/50" />
      );
    }
    return <span className="text-foreground font-medium">{value}</span>;
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Compare plans
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          See what's included in each plan and choose the right one for your needs.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="overflow-x-auto"
      >
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="text-left p-4 border-b border-border"></th>
              {plans.map((plan) => (
                <th key={plan.name} className="p-4 border-b border-border text-center relative">
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px]">
                      Popular
                    </Badge>
                  )}
                  <div className="text-lg font-semibold text-foreground">{plan.name}</div>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((feature, index) => (
              <tr
                key={feature.name}
                className={index % 2 === 0 ? "bg-muted/30" : ""}
              >
                <td className="p-4 text-sm text-foreground font-medium border-b border-border/50">
                  {feature.name}
                </td>
                <td className="p-4 text-center border-b border-border/50">
                  <div className="flex justify-center">{renderValue(feature.free)}</div>
                </td>
                <td className={`p-4 text-center border-b border-border/50 ${plans[1].popular ? "bg-primary/5" : ""}`}>
                  <div className="flex justify-center">{renderValue(feature.pro)}</div>
                </td>
                <td className="p-4 text-center border-b border-border/50">
                  <div className="flex justify-center">{renderValue(feature.enterprise)}</div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="p-4"></td>
              <td className="p-4 text-center">
                <Button variant="outline" className="bg-secondary text-secondary-foreground hover:bg-accent">
                  Get Started
                </Button>
              </td>
              <td className="p-4 text-center">
                <Button className="gap-2">
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </td>
              <td className="p-4 text-center">
                <Button variant="outline" className="bg-secondary text-secondary-foreground hover:bg-accent">
                  Contact Sales
                </Button>
              </td>
            </tr>
          </tfoot>
        </table>
      </motion.div>
    </div>
  );
};

export default PricingComparison;

export const PricingComparisonCode = `import { Check, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { name: "Projects", free: "3", pro: "Unlimited", enterprise: "Unlimited" },
  { name: "Storage", free: "1GB", pro: "100GB", enterprise: "Unlimited" },
  { name: "API access", free: false, pro: true, enterprise: true },
  // ... more features
];

const PricingComparison = () => (
  <table className="w-full border-collapse">
    <thead>
      <tr>
        <th className="p-4 border-b"></th>
        <th className="p-4 border-b text-center">
          <div className="font-semibold">Free</div>
          <span className="text-3xl font-bold">$0</span>/month
        </th>
        <th className="p-4 border-b text-center">
          <Badge>Popular</Badge>
          <div className="font-semibold">Pro</div>
          <span className="text-3xl font-bold">$49</span>/month
        </th>
        <th className="p-4 border-b text-center">
          <div className="font-semibold">Enterprise</div>
          <span className="text-3xl font-bold">$199</span>/month
        </th>
      </tr>
    </thead>
    <tbody>
      {features.map((feature, i) => (
        <tr key={feature.name} className={i % 2 === 0 ? "bg-muted/30" : ""}>
          <td className="p-4 font-medium">{feature.name}</td>
          <td className="p-4 text-center">{typeof feature.free === "boolean" ? (feature.free ? <Check /> : <X />) : feature.free}</td>
          <td className="p-4 text-center bg-primary/5">{/* ... */}</td>
          <td className="p-4 text-center">{/* ... */}</td>
        </tr>
      ))}
    </tbody>
  </table>
);`;
