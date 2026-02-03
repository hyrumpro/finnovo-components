import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, Zap, Shield, Cpu, Cloud, Code } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for performance with sub-millisecond response times.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption with SOC2 and GDPR compliance.",
  },
  {
    icon: Cloud,
    title: "Cloud Native",
    description: "Built for scale with automatic load balancing and CDN.",
  },
  {
    icon: Code,
    title: "Developer First",
    description: "Comprehensive APIs and SDKs for seamless integration.",
  },
];

const SpotlightCard = () => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Spotlight Cards</h2>
        <p className="text-muted-foreground">Move your cursor to reveal the spotlight effect</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {features.map((feature, index) => (
          <SpotlightCardItem key={feature.title} feature={feature} index={index} />
        ))}
      </div>
    </div>
  );
};

const SpotlightCardItem = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative p-6 bg-card border border-border rounded-2xl overflow-hidden group cursor-pointer"
    >
      {/* Spotlight gradient */}
      <div
        className="absolute pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(var(--primary-rgb, 139, 92, 246), 0.15), transparent 40%)`,
          inset: 0,
          opacity: isHovered ? 1 : 0,
        }}
      />
      
      {/* Border glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, rgba(var(--primary-rgb, 139, 92, 246), 0.3), transparent 40%)`,
          opacity: isHovered ? 1 : 0,
          mask: "linear-gradient(black, black) content-box, linear-gradient(black, black)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "1px",
          borderRadius: "1rem",
        }}
      />
      
      <div className="relative">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
          <feature.icon className="w-6 h-6 text-primary" />
        </div>
        
        {/* Content */}
        <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
        <p className="text-sm text-muted-foreground">{feature.description}</p>
        
        {/* Decorative sparkle */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0 }}
          className="absolute top-0 right-0"
        >
          <Sparkles className="w-5 h-5 text-primary" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export const SpotlightCardCode = `import { useState, useRef } from "react";
import { motion } from "framer-motion";

const SpotlightCard = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-card rounded-2xl overflow-hidden"
    >
      <div
        style={{
          background: \`radial-gradient(600px at \${position.x}px \${position.y}px, rgba(139,92,246,0.15), transparent)\`,
          opacity: isHovered ? 1 : 0,
        }}
        className="absolute inset-0 transition-opacity"
      />
      {/* Content */}
    </div>
  );
};`;

export default SpotlightCard;
