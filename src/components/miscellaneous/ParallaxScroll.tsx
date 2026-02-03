import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Sparkles, Zap, Shield, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
  {
    icon: Sparkles,
    title: "Design System",
    description: "A comprehensive design system with tokens, components, and patterns for consistent UX.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimized for speed with lazy loading, code splitting, and CDN distribution.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Shield,
    title: "Security",
    description: "Enterprise-grade security with encryption, auth, and compliance certifications.",
    color: "from-emerald-500 to-green-600",
  },
  {
    icon: Rocket,
    title: "Scalability",
    description: "Built to scale from startup to enterprise with auto-scaling infrastructure.",
    color: "from-cyan-500 to-blue-600",
  },
];

const ParallaxScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-[200vh] py-20">
      <div className="sticky top-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-2">Parallax Scroll</h2>
          <p className="text-muted-foreground">Scroll to see the parallax effect</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {sections.map((section, index) => (
            <ParallaxCard 
              key={section.title} 
              section={section} 
              index={index}
              progress={scrollProgress}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const ParallaxCard = ({ 
  section, 
  index,
  progress 
}: { 
  section: typeof sections[0]; 
  index: number;
  progress: number;
}) => {
  // Different speeds for each card
  const speeds = [0.8, 1.2, 0.6, 1.0];
  const directions = [1, -1, -1, 1];
  
  const translateY = progress * 100 * speeds[index] * directions[index];
  const scale = 1 + progress * 0.05 * (index % 2 === 0 ? 1 : -1);
  const rotate = progress * 5 * directions[index];

  return (
    <motion.div
      style={{
        y: translateY,
        scale: Math.max(0.9, Math.min(1.1, scale)),
        rotate,
      }}
      className="bg-card border border-border rounded-2xl p-6 shadow-lg"
    >
      <div className={cn(
        "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4",
        section.color
      )}>
        <section.icon className="w-6 h-6 text-white" />
      </div>
      
      <h3 className="text-lg font-semibold text-foreground mb-2">{section.title}</h3>
      <p className="text-sm text-muted-foreground">{section.description}</p>
      
      {/* Progress indicator */}
      <div className="mt-4 h-1 bg-muted rounded-full overflow-hidden">
        <motion.div
          className={cn("h-full bg-gradient-to-r rounded-full", section.color)}
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </motion.div>
  );
};

export const ParallaxScrollCode = `import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

const ParallaxScroll = () => {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const rect = ref.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      setProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={ref} className="min-h-[200vh]">
      <div className="sticky top-20">
        <motion.div style={{ y: progress * 100 }}>
          {/* Parallax content */}
        </motion.div>
      </div>
    </div>
  );
};`;

export default ParallaxScroll;
