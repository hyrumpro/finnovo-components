import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, Zap, Users, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

const usageTiers = [
  { users: 5, price: 19, label: "Starter", icon: Zap },
  { users: 15, price: 49, label: "Growth", icon: Users },
  { users: 50, price: 99, label: "Scale", icon: Sparkles },
  { users: 100, price: 179, label: "Business", icon: Building2 },
  { users: 250, price: 349, label: "Enterprise", icon: Building2 },
];

const features = [
  { name: "Unlimited projects", included: [0, 1, 2, 3, 4] },
  { name: "Priority support", included: [1, 2, 3, 4] },
  { name: "Advanced analytics", included: [2, 3, 4] },
  { name: "Custom integrations", included: [3, 4] },
  { name: "Dedicated account manager", included: [4] },
  { name: "SLA guarantee", included: [4] },
];

const PricingSlider = () => {
  const [tierIndex, setTierIndex] = useState(1);
  const currentTier = usageTiers[tierIndex];
  const IconComponent = currentTier.icon;

  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
          Flexible Pricing
        </Badge>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Pay for what you need
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Slide to select your team size. All plans include our core features.
        </p>
      </div>

      {/* Main pricing card */}
      <motion.div
        layout
        className="relative rounded-3xl border border-border bg-card overflow-hidden"
      >
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-50" />

        <div className="relative p-8 md:p-12">
          {/* Slider section */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm text-muted-foreground">Team size</span>
              <motion.div
                key={tierIndex}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2"
              >
                <Badge variant="secondary" className="text-sm font-medium">
                  {currentTier.users} users
                </Badge>
              </motion.div>
            </div>
            
            <Slider
              value={[tierIndex]}
              onValueChange={(v) => setTierIndex(v[0])}
              max={usageTiers.length - 1}
              step={1}
              className="w-full"
            />

            <div className="flex justify-between mt-3">
              {usageTiers.map((tier, idx) => (
                <button
                  key={tier.users}
                  onClick={() => setTierIndex(idx)}
                  className={`text-xs transition-colors ${
                    idx === tierIndex 
                      ? "text-primary font-medium" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tier.users}
                </button>
              ))}
            </div>
          </div>

          {/* Price display */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTier.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center gap-3 mb-2"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{currentTier.label}</h3>
                    <p className="text-sm text-muted-foreground">Up to {currentTier.users} team members</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTier.price}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-right"
              >
                <div className="flex items-baseline gap-1 justify-end">
                  <span className="text-5xl md:text-6xl font-bold text-foreground">${currentTier.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  ${(currentTier.price / currentTier.users).toFixed(2)} per user
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {features.map((feature, idx) => {
              const isIncluded = feature.included.includes(tierIndex);
              return (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isIncluded ? 1 : 0.4 }}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                    isIncluded ? "bg-primary/5" : "bg-muted/30"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                    isIncluded ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className={`text-sm ${isIncluded ? "text-foreground" : "text-muted-foreground"}`}>
                    {feature.name}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <Button size="lg" className="w-full text-base">
            Start {currentTier.label} Plan
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default PricingSlider;

export const PricingSliderCode = `import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, Zap, Users, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

const usageTiers = [
  { users: 5, price: 19, label: "Starter", icon: Zap },
  { users: 15, price: 49, label: "Growth", icon: Users },
  { users: 50, price: 99, label: "Scale", icon: Sparkles },
  { users: 100, price: 179, label: "Business", icon: Building2 },
  { users: 250, price: 349, label: "Enterprise", icon: Building2 },
];

const PricingSlider = () => {
  const [tierIndex, setTierIndex] = useState(1);
  const currentTier = usageTiers[tierIndex];

  return (
    <div className="w-full max-w-4xl mx-auto p-8">
      <motion.div layout className="rounded-3xl border bg-card p-12">
        <Slider
          value={[tierIndex]}
          onValueChange={(v) => setTierIndex(v[0])}
          max={usageTiers.length - 1}
          step={1}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTier.price}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className="text-6xl font-bold">\${currentTier.price}</span>/month
          </motion.div>
        </AnimatePresence>
        <Button size="lg" className="w-full">Start {currentTier.label} Plan</Button>
      </motion.div>
    </div>
  );
};`;
