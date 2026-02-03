import { motion } from "framer-motion";
import { X, ArrowRight, Bell, Gift, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const CtaFloating = () => {
  const [activeVariant, setActiveVariant] = useState<"promo" | "feature" | "notification">("promo");
  const [isVisible, setIsVisible] = useState(true);

  const variants = {
    promo: {
      icon: <Gift className="w-5 h-5 text-white" />,
      gradient: "from-primary to-orange-500",
      title: "Limited Time Offer!",
      subtitle: "Get 50% off your first month",
      cta: "Claim Now"
    },
    feature: {
      icon: <Zap className="w-5 h-5 text-white" />,
      gradient: "from-blue-500 to-cyan-500",
      title: "New Feature Available",
      subtitle: "Try our AI-powered dashboard",
      cta: "Learn More"
    },
    notification: {
      icon: <Bell className="w-5 h-5 text-white" />,
      gradient: "from-green-500 to-emerald-500",
      title: "You have new updates",
      subtitle: "3 items require your attention",
      cta: "View All"
    }
  };

  const current = variants[activeVariant];

  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      {/* Variant Selector */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {Object.keys(variants).map((key) => (
          <Button
            key={key}
            variant={activeVariant === key ? "default" : "outline"}
            size="sm"
            onClick={() => {
              setActiveVariant(key as keyof typeof variants);
              setIsVisible(true);
            }}
            className="capitalize"
          >
            {key}
          </Button>
        ))}
      </div>

      <p className="text-center text-muted-foreground text-sm mb-4">
        ↓ Preview of floating CTA bar (normally fixed at bottom of viewport)
      </p>
      
      {/* Demo Container */}
      <div className="relative min-h-[200px] rounded-xl border border-dashed border-border/50 bg-muted/20 flex items-end justify-center pb-4">
        {isVisible ? (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 20 }}
            className="w-[90%] max-w-2xl"
          >
            <div className="bg-card/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className={`hidden sm:flex w-10 h-10 rounded-xl bg-gradient-to-br ${current.gradient} items-center justify-center`}>
                  {current.icon}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {current.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {current.subtitle}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button size="sm" className="gap-1.5">
                  {current.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="h-8 w-8 p-0"
                  onClick={() => setIsVisible(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        ) : (
          <Button variant="outline" size="sm" onClick={() => setIsVisible(true)}>
            Show Floating CTA
          </Button>
        )}
      </div>
    </div>
  );
};

export default CtaFloating;

export const CtaFloatingCode = `import { useState } from "react";
import { motion } from "framer-motion";
import { X, ArrowRight, Bell, Gift, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaFloating = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [variant, setVariant] = useState("promo");

  const config = {
    promo: { icon: Gift, gradient: "from-primary to-orange-500", title: "Limited Time Offer!", cta: "Claim Now" },
    feature: { icon: Zap, gradient: "from-blue-500 to-cyan-500", title: "New Feature!", cta: "Learn More" },
    notification: { icon: Bell, gradient: "from-green-500 to-emerald-500", title: "New Updates", cta: "View All" }
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl"
    >
      <div className="bg-card/95 backdrop-blur-xl border rounded-2xl shadow-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={\`w-10 h-10 rounded-xl bg-gradient-to-br \${config[variant].gradient} flex items-center justify-center\`}>
            <config[variant].icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-sm">{config[variant].title}</p>
            <p className="text-xs text-muted-foreground">Click to learn more</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button size="sm" className="gap-1.5">{config[variant].cta} <ArrowRight className="w-3.5 h-3.5" /></Button>
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => setIsVisible(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};`;
