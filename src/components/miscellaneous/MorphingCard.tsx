import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Zap, Star, Crown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const cards = [
  {
    id: "starter",
    icon: Package,
    title: "Starter",
    price: 9,
    features: ["5 projects", "10GB storage", "Email support"],
    gradient: "from-emerald-500 to-green-600",
  },
  {
    id: "pro",
    icon: Zap,
    title: "Professional",
    price: 29,
    features: ["Unlimited projects", "100GB storage", "Priority support", "API access"],
    gradient: "from-violet-500 to-purple-600",
    popular: true,
  },
  {
    id: "enterprise",
    icon: Crown,
    title: "Enterprise",
    price: 99,
    features: ["Unlimited everything", "Custom SLA", "Dedicated support", "SSO"],
    gradient: "from-amber-500 to-orange-600",
  },
];

const MorphingCard = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Morphing Cards</h2>
        <p className="text-muted-foreground">Click a card to see it expand with smooth animation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              layout
              layoutId={card.id}
              onClick={() => setSelectedCard(selectedCard === card.id ? null : card.id)}
              className={cn(
                "relative bg-card border border-border rounded-2xl cursor-pointer overflow-hidden",
                selectedCard === card.id && "md:col-span-3"
              )}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Popular badge */}
              {card.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    Popular
                  </span>
                </div>
              )}

              <motion.div layout="position" className="p-6">
                <div className={cn(
                  "flex",
                  selectedCard === card.id ? "flex-row items-start gap-8" : "flex-col"
                )}>
                  {/* Left section */}
                  <motion.div layout="position" className={selectedCard === card.id ? "flex-1" : ""}>
                    {/* Icon */}
                    <motion.div
                      layout
                      className={cn(
                        "rounded-xl bg-gradient-to-br flex items-center justify-center mb-4",
                        card.gradient,
                        selectedCard === card.id ? "w-16 h-16" : "w-12 h-12"
                      )}
                    >
                      <card.icon className={cn("text-white", selectedCard === card.id ? "w-8 h-8" : "w-6 h-6")} />
                    </motion.div>

                    {/* Title & Price */}
                    <motion.h3 layout="position" className="text-xl font-bold text-foreground mb-1">
                      {card.title}
                    </motion.h3>
                    <motion.div layout="position" className="flex items-baseline gap-1 mb-4">
                      <span className={cn("font-bold text-foreground", selectedCard === card.id ? "text-4xl" : "text-2xl")}>
                        ${card.price}
                      </span>
                      <span className="text-muted-foreground">/month</span>
                    </motion.div>

                    {/* Features */}
                    <motion.ul layout="position" className="space-y-2">
                      {card.features.map((feature, i) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <Check className="w-4 h-4 text-primary" />
                          {feature}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </motion.div>

                  {/* Expanded content */}
                  {selectedCard === card.id && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1"
                    >
                      <h4 className="text-lg font-semibold text-foreground mb-3">Why choose {card.title}?</h4>
                      <p className="text-muted-foreground text-sm mb-4">
                        Perfect for {card.id === "starter" ? "individuals and small teams getting started" : 
                        card.id === "pro" ? "growing businesses that need more power and flexibility" :
                        "large organizations with complex requirements"}.
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          "px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r",
                          card.gradient
                        )}
                      >
                        Get Started with {card.title}
                      </motion.button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export const MorphingCardCode = `import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MorphingCard = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="grid grid-cols-3 gap-4">
      {cards.map((card) => (
        <motion.div
          key={card.id}
          layout
          layoutId={card.id}
          onClick={() => setSelected(selected === card.id ? null : card.id)}
          className={cn(
            "bg-card rounded-2xl cursor-pointer",
            selected === card.id && "col-span-3"
          )}
        >
          <motion.div layout="position" className="p-6">
            {/* Content with layout animations */}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};`;

export default MorphingCard;
