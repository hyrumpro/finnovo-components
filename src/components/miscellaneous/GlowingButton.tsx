import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Zap, Rocket, Star, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const buttons = [
  { 
    label: "Get Started", 
    icon: Rocket, 
    gradient: "from-violet-600 via-purple-600 to-indigo-600",
    glow: "shadow-violet-500/50",
    hoverGlow: "hover:shadow-violet-500/75"
  },
  { 
    label: "Upgrade Now", 
    icon: Zap, 
    gradient: "from-amber-500 via-orange-500 to-red-500",
    glow: "shadow-orange-500/50",
    hoverGlow: "hover:shadow-orange-500/75"
  },
  { 
    label: "Join Waitlist", 
    icon: Star, 
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    glow: "shadow-blue-500/50",
    hoverGlow: "hover:shadow-blue-500/75"
  },
  { 
    label: "Explore", 
    icon: Sparkles, 
    gradient: "from-pink-500 via-rose-500 to-red-500",
    glow: "shadow-pink-500/50",
    hoverGlow: "hover:shadow-pink-500/75"
  },
];

const GlowingButton = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Glowing Buttons</h2>
        <p className="text-muted-foreground">Hover to see the magic</p>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {buttons.map((button, index) => (
          <motion.button
            key={button.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onHoverStart={() => setHoveredIndex(index)}
            onHoverEnd={() => setHoveredIndex(null)}
            className={cn(
              "relative px-6 py-3 rounded-xl font-semibold text-white",
              "bg-gradient-to-r shadow-xl transition-all duration-300",
              button.gradient,
              button.glow,
              button.hoverGlow,
              "hover:shadow-2xl"
            )}
          >
            {/* Animated border */}
            <motion.div
              className={cn(
                "absolute -inset-[2px] rounded-xl bg-gradient-to-r opacity-0 blur-sm transition-opacity",
                button.gradient
              )}
              animate={{ opacity: hoveredIndex === index ? 0.75 : 0 }}
            />
            
            {/* Button content */}
            <span className="relative flex items-center gap-2">
              <button.icon className="w-5 h-5" />
              {button.label}
            </span>
          </motion.button>
        ))}
      </div>
      
      {/* Animated gradient border button */}
      <div className="mt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative p-[2px] rounded-2xl overflow-hidden group"
        >
          {/* Animated gradient border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-violet-500 via-pink-500 via-orange-500 via-yellow-500 to-violet-500 bg-[length:200%_100%]"
          />
          
          <button className="relative px-8 py-4 bg-background rounded-[14px] font-semibold text-foreground flex items-center gap-3 group-hover:bg-background/90 transition-colors">
            <span>Animated Border</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </button>
        </motion.div>
      </div>
      
      {/* Pulse button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="relative px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold overflow-hidden"
      >
        {/* Pulse rings */}
        <motion.span
          animate={{ scale: [1, 2], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-xl bg-primary"
        />
        <motion.span
          animate={{ scale: [1, 2], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          className="absolute inset-0 rounded-xl bg-primary"
        />
        <span className="relative flex items-center gap-2">
          <Sparkles className="w-5 h-5" />
          Pulse Effect
        </span>
      </motion.button>
    </div>
  );
};

export const GlowingButtonCode = `import { motion } from "framer-motion";

const GlowingButton = () => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className="relative px-6 py-3 rounded-xl font-semibold text-white
        bg-gradient-to-r from-violet-600 to-indigo-600
        shadow-xl shadow-violet-500/50
        hover:shadow-violet-500/75 hover:shadow-2xl
        transition-all duration-300"
    >
      Get Started
    </motion.button>
  );
};`;

export default GlowingButton;
