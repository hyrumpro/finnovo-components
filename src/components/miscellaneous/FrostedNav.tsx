import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Search, Bell, User, Settings, Plus, X } from "lucide-react";

const navItems = [
  { icon: Home, label: "Home" },
  { icon: Search, label: "Search" },
  { icon: Bell, label: "Alerts", badge: 3 },
  { icon: User, label: "Profile" },
  { icon: Settings, label: "Settings" },
];

const FrostedNav = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Dock Navigation</h2>
        <p className="text-muted-foreground">Floating navigation bar with active states</p>
      </div>

      <div className="relative flex items-center justify-center h-44">
        {/* Animated background orbs */}
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-40 h-40 bg-primary/20 rounded-full blur-[60px]"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-8 w-32 h-32 bg-accent/20 rounded-full blur-[50px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-24 h-24 bg-secondary/30 rounded-full blur-[40px]"
        />

        {/* Navigation bar */}
        <motion.nav
          layout
          className="relative rounded-[22px] overflow-hidden shadow-2xl shadow-black/10 dark:shadow-black/30"
        >
          {/* Multi-layer glass effect */}
          <div className="absolute inset-0 bg-card/95 backdrop-blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-muted/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-muted/20 to-transparent" />
          
          {/* Inner border */}
          <div className="absolute inset-[0.5px] rounded-[21px] border border-border/50" />

          <div className="relative flex items-center gap-1 p-2">
            {navItems.map((item, i) => (
              <motion.button
                key={item.label}
                onClick={() => setActiveIndex(i)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative px-4 py-3 rounded-[16px] transition-colors duration-300 ${
                  activeIndex === i 
                    ? "text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {activeIndex === i && (
                  <motion.div
                    layoutId="navPill"
                    className="absolute inset-0 bg-primary rounded-[16px] shadow-lg shadow-primary/30"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <div className="relative flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                  {item.badge && activeIndex !== i && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-destructive rounded-full text-[9px] text-destructive-foreground flex items-center justify-center font-bold"
                    >
                      {item.badge}
                    </motion.span>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.nav>
      </div>

      {/* Mobile floating action button variant */}
      <div className="text-center mt-6 mb-4">
        <p className="text-sm text-muted-foreground">Mobile floating action</p>
      </div>

      <div className="relative flex justify-center h-28">
        {/* Background orb */}
        <motion.div
          animate={{ scale: isExpanded ? 1.2 : 1 }}
          className="absolute w-24 h-24 bg-primary/20 rounded-full blur-3xl"
        />

        <motion.div
          layout
          className="absolute bottom-0 rounded-[20px] overflow-hidden shadow-2xl shadow-black/10 dark:shadow-black/30"
        >
          {/* Glass layers */}
          <div className="absolute inset-0 bg-card/95 backdrop-blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-muted/40 to-transparent" />
          <div className="absolute inset-[0.5px] rounded-[19px] border border-border/50" />

          <div className="relative flex items-center gap-2 p-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-12 h-12 rounded-[14px] bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30"
            >
              <motion.div
                animate={{ rotate: isExpanded ? 45 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                {isExpanded ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </motion.div>
            </motion.button>

            <AnimatePresence>
              {isExpanded && (
                <>
                  {navItems.slice(0, 3).map((item, i) => (
                    <motion.button
                      key={item.label}
                      initial={{ opacity: 0, scale: 0, x: -20 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0, x: -20 }}
                      transition={{ delay: i * 0.05, type: "spring", stiffness: 400 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 rounded-[14px] bg-muted/80 border border-border/50 text-foreground flex items-center justify-center hover:bg-muted transition-colors shadow-lg"
                    >
                      <item.icon className="w-5 h-5" />
                    </motion.button>
                  ))}
                </>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export const FrostedNavCode = `import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FrostedNav = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.nav layout className="relative rounded-[22px] overflow-hidden">
      {/* Multi-layer glass effect */}
      <div className="absolute inset-0 bg-white/80 dark:bg-black/60 backdrop-blur-3xl" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-white/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="absolute inset-[0.5px] rounded-[21px] border border-white/50" />

      <div className="relative flex items-center gap-1 p-2">
        {items.map((item, i) => (
          <button key={i} onClick={() => setActiveIndex(i)} className="relative px-4 py-3 rounded-[16px]">
            {activeIndex === i && (
              <motion.div
                layoutId="navPill"
                className="absolute inset-0 bg-primary rounded-[16px] shadow-lg"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            <item.icon className="relative w-5 h-5" />
          </button>
        ))}
      </div>
    </motion.nav>
  );
};`;

export default FrostedNav;