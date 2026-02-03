import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Check, Zap } from "lucide-react";

const features = ["Unlimited projects", "Priority support", "Advanced analytics", "Custom integrations"];

const FrostedCard = () => {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-100, 100], [5, -5]), { stiffness: 400, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-100, 100], [-5, 5]), { stiffness: 400, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Glass Pricing Card</h2>
        <p className="text-muted-foreground">Premium glassmorphism with 3D depth</p>
      </div>

      <div 
        className="relative p-1"
        style={{ perspective: 1000 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setIsHovered(true)}
      >
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          <div className="absolute top-0 left-1/4 w-32 h-32 bg-primary/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-accent/30 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-0 w-24 h-24 bg-secondary/40 rounded-full blur-3xl" />
        </motion.div>

        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Multi-layer glass background */}
          <div className="absolute inset-0 bg-card/95 backdrop-blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-muted/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-muted/30 to-transparent" />
          
          {/* Subtle shimmer on hover */}
          <motion.div 
            animate={{ 
              x: isHovered ? ["-100%", "200%"] : "-100%",
              opacity: isHovered ? [0, 0.3, 0] : 0
            }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent skew-x-12"
          />
          
          {/* Inner border */}
          <div className="absolute inset-[0.5px] rounded-[23px] border border-border/50" />
          
          {/* Subtle noise */}
          <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%" height="100%" filter="url(%23noise)"/%3E%3C/svg%3E")' }} />

          {/* Content with 3D depth */}
          <div className="relative p-6 space-y-6" style={{ transform: "translateZ(30px)" }}>
            {/* Badge */}
            <div className="flex items-center justify-between">
              <motion.div
                animate={{ scale: isHovered ? 1.05 : 1 }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium shadow-lg shadow-primary/30"
              >
                <Sparkles className="w-4 h-4" />
                Most Popular
              </motion.div>
              <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                <Zap className="w-3.5 h-3.5 text-primary" />
                Billed yearly
              </div>
            </div>

            {/* Price */}
            <div className="space-y-1">
              <h3 className="text-xl font-semibold text-foreground">Pro Plan</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold text-foreground tracking-tight">$49</span>
                <span className="text-muted-foreground font-medium">/month</span>
              </div>
              <p className="text-sm text-muted-foreground">Everything you need to scale</p>
            </div>

            {/* Features */}
            <div className="space-y-3 py-2">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-foreground font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl bg-foreground text-background font-semibold flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-shadow"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export const FrostedCardCode = `import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const FrostedCard = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(mouseY, [-100, 100], [5, -5]), { stiffness: 400, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-100, 100], [-5, 5]), { stiffness: 400, damping: 30 });

  return (
    <div className="relative" style={{ perspective: 1000 }}>
      {/* Animated gradient orbs */}
      <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity }}>
        <div className="absolute w-32 h-32 bg-violet-500/40 rounded-full blur-3xl" />
        <div className="absolute w-32 h-32 bg-cyan-500/40 rounded-full blur-3xl" />
      </motion.div>

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-3xl overflow-hidden"
      >
        {/* Apple-style multi-layer glass */}
        <div className="absolute inset-0 bg-white/75 dark:bg-black/60 backdrop-blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-white/10" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent" />
        <div className="absolute inset-[0.5px] rounded-[23px] border border-white/50" />
        
        <div className="relative p-6" style={{ transform: "translateZ(30px)" }}>
          {/* Content with 3D depth */}
        </div>
      </motion.div>
    </div>
  );
};`;

export default FrostedCard;