import { motion } from "framer-motion";
import { Rocket, Shield, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const offers = [
  {
    icon: Rocket,
    title: "Starter",
    description: "Perfect for individuals and small projects",
    cta: "Start Free",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Pro",
    description: "For growing teams that need more power",
    cta: "Upgrade Now",
    gradient: "from-primary to-orange-500",
    featured: true,
  },
  {
    icon: Shield,
    title: "Enterprise",
    description: "Custom solutions for large organizations",
    cta: "Contact Sales",
    gradient: "from-purple-500 to-pink-500",
  },
];

const CtaCards = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Choose your path
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Select the plan that fits your needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
            >
              <Card className={`relative overflow-hidden h-full ${offer.featured ? 'border-primary ring-2 ring-primary/20' : ''}`}>
                {offer.featured && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-orange-500" />
                )}
                <CardContent className="p-6 flex flex-col h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${offer.gradient} flex items-center justify-center mb-4`}>
                    <offer.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{offer.title}</h3>
                  <p className="text-sm text-muted-foreground mb-6 flex-1">{offer.description}</p>
                  <Button 
                    variant={offer.featured ? "default" : "outline"} 
                    className="w-full gap-2"
                  >
                    {offer.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default CtaCards;

export const CtaCardsCode = `import { Rocket, Shield, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const offers = [
  { icon: Rocket, title: "Starter", description: "Perfect for individuals", cta: "Start Free", gradient: "from-blue-500 to-cyan-500" },
  { icon: Zap, title: "Pro", description: "For growing teams", cta: "Upgrade Now", gradient: "from-primary to-orange-500", featured: true },
  { icon: Shield, title: "Enterprise", description: "Custom solutions", cta: "Contact Sales", gradient: "from-purple-500 to-pink-500" },
];

const CtaCards = () => (
  <div className="grid md:grid-cols-3 gap-6">
    {offers.map((offer) => (
      <Card key={offer.title} className={offer.featured ? 'border-primary ring-2 ring-primary/20' : ''}>
        <CardContent className="p-6 flex flex-col h-full">
          <div className={\`w-12 h-12 rounded-xl bg-gradient-to-br \${offer.gradient} flex items-center justify-center mb-4\`}>
            <offer.icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold mb-2">{offer.title}</h3>
          <p className="text-sm text-muted-foreground mb-6 flex-1">{offer.description}</p>
          <Button variant={offer.featured ? "default" : "outline"} className="w-full gap-2">
            {offer.cta} <ArrowRight className="w-4 h-4" />
          </Button>
        </CardContent>
      </Card>
    ))}
  </div>
);`;
