import { motion } from "framer-motion";
import { Sparkles, Zap, Shield, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

const cards = [
  {
    icon: Sparkles,
    title: "Rainbow Border",
    description: "Animated gradient that rotates around the card edge.",
  },
  {
    icon: Zap,
    title: "Pulse Border",
    description: "Glowing border that pulses with energy.",
  },
  {
    icon: Shield,
    title: "Shimmer Border",
    description: "Subtle shimmer effect that catches the light.",
  },
  {
    icon: Crown,
    title: "Neon Border",
    description: "Vibrant neon glow for a cyberpunk aesthetic.",
  },
];

const GradientBorder = () => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Gradient Borders</h2>
        <p className="text-muted-foreground">Animated border effects for attention-grabbing components</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Rainbow rotating border */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative p-[2px] rounded-2xl overflow-hidden group"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-[conic-gradient(from_0deg,#ec4899,#8b5cf6,#3b82f6,#10b981,#f59e0b,#ec4899)]"
          />
          <div className="relative bg-card rounded-[14px] p-6">
            <Sparkles className="w-8 h-8 text-primary mb-3" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Rainbow Border</h3>
            <p className="text-sm text-muted-foreground">
              Animated gradient that rotates around the card edge.
            </p>
          </div>
        </motion.div>

        {/* Pulse glow border */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative p-[2px] rounded-2xl"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 blur-sm"
          />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500" />
          <div className="relative bg-card rounded-[14px] p-6">
            <Zap className="w-8 h-8 text-primary mb-3" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Pulse Border</h3>
            <p className="text-sm text-muted-foreground">
              Glowing border that pulses with energy.
            </p>
          </div>
        </motion.div>

        {/* Shimmer border */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative p-[1px] rounded-2xl overflow-hidden"
        >
          <motion.div
            animate={{ x: ["-200%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12"
            style={{ width: "50%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-500/50 to-gray-600/50" />
          <div className="relative bg-card rounded-[15px] p-6">
            <Shield className="w-8 h-8 text-primary mb-3" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Shimmer Border</h3>
            <p className="text-sm text-muted-foreground">
              Subtle shimmer effect that catches the light.
            </p>
          </div>
        </motion.div>

        {/* Neon border */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative p-[2px] rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"
        >
          <motion.div
            animate={{ 
              boxShadow: [
                "0 0 20px rgba(34, 211, 238, 0.5)",
                "0 0 40px rgba(34, 211, 238, 0.3)",
                "0 0 20px rgba(34, 211, 238, 0.5)",
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-2xl"
          />
          <div className="relative bg-card rounded-[14px] p-6">
            <Crown className="w-8 h-8 text-cyan-400 mb-3" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Neon Border</h3>
            <p className="text-sm text-muted-foreground">
              Vibrant neon glow for a cyberpunk aesthetic.
            </p>
          </div>
        </motion.div>
      </div>

      {/* CTA with animated border */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 text-center"
      >
        <div className="inline-block relative p-[2px] rounded-full overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-[conic-gradient(from_0deg,#8b5cf6,#ec4899,#f59e0b,#10b981,#8b5cf6)]"
          />
          <button className="relative px-8 py-3 bg-background rounded-full font-semibold text-foreground hover:bg-background/90 transition-colors">
            Get Started Free
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export const GradientBorderCode = `import { motion } from "framer-motion";

const GradientBorder = () => {
  return (
    <div className="relative p-[2px] rounded-2xl overflow-hidden">
      {/* Rotating gradient background */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-[conic-gradient(from_0deg,#ec4899,#8b5cf6,#3b82f6,#10b981,#f59e0b,#ec4899)]"
      />
      {/* Card content with matching border radius */}
      <div className="relative bg-card rounded-[14px] p-6">
        Content goes here
      </div>
    </div>
  );
};`;

export default GradientBorder;
