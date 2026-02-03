import { motion } from "framer-motion";
import { Check, Shield, Clock, Headphones, Lock, Server, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  { icon: Shield, title: "Enterprise Security", description: "SOC 2 Type II, GDPR, HIPAA compliant" },
  { icon: Lock, title: "SSO & SAML", description: "Integrate with your identity provider" },
  { icon: Server, title: "Dedicated Infrastructure", description: "Isolated deployment options" },
  { icon: Users, title: "Unlimited Seats", description: "Scale your team without limits" },
  { icon: Clock, title: "99.99% SLA", description: "Guaranteed uptime with penalties" },
  { icon: Headphones, title: "Dedicated Support", description: "Named success manager" },
];

const included = [
  "All Pro features included",
  "Custom contract terms",
  "Advanced audit logging",
  "Priority feature requests",
  "Custom integrations",
  "Quarterly business reviews",
  "Training & onboarding",
  "API rate limit increases",
];

const PricingEnterprise = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)", transition: { duration: 0.3 } }}
        className="rounded-3xl border border-border bg-gradient-to-b from-muted/50 to-card overflow-hidden"
      >
        {/* Header */}
        <div className="p-8 md:p-12 border-b border-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                Enterprise
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Built for scale
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Get dedicated infrastructure, advanced security, and premium support 
                tailored to your organization's needs.
              </p>
            </div>
            <div className="shrink-0">
              <div className="text-sm text-muted-foreground mb-2">Starting at</div>
              <div className="text-4xl font-bold text-foreground">Custom</div>
              <div className="text-sm text-muted-foreground">pricing</div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="p-8 md:p-12 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground mb-6">Enterprise Features</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Included list */}
        <div className="p-8 md:p-12">
          <h3 className="text-lg font-semibold text-foreground mb-6">Everything included</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {included.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <Check className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="gap-2">
              Contact Sales
            </Button>
            <Button size="lg" variant="outline" className="bg-secondary text-secondary-foreground hover:bg-accent">
              Schedule Demo
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PricingEnterprise;

export const PricingEnterpriseCode = `import { motion } from "framer-motion";
import { Check, Shield, Clock, Headphones, Lock, Server, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  { icon: Shield, title: "Enterprise Security", description: "SOC 2 Type II, GDPR, HIPAA" },
  { icon: Lock, title: "SSO & SAML", description: "Identity provider integration" },
  { icon: Server, title: "Dedicated Infrastructure", description: "Isolated deployment" },
  // ... more features
];

const PricingEnterprise = () => (
  <div className="rounded-3xl border bg-gradient-to-b from-muted/50 to-card overflow-hidden">
    {/* Header */}
    <div className="p-12 border-b">
      <Badge>Enterprise</Badge>
      <h2 className="text-4xl font-bold">Built for scale</h2>
      <p className="text-muted-foreground">Dedicated infrastructure, security, and support.</p>
      <div className="text-4xl font-bold">Custom</div>
    </div>

    {/* Features grid */}
    <div className="p-12 border-b">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => (
          <div className="flex gap-4">
            <f.icon className="w-5 h-5 text-primary" />
            <div>
              <h4 className="font-medium">{f.title}</h4>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* CTA */}
    <div className="p-12 flex gap-4">
      <Button size="lg">Contact Sales</Button>
      <Button size="lg" variant="outline">Schedule Demo</Button>
    </div>
  </div>
);`;
