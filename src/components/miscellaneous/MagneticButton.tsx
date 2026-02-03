import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Rocket, Download } from "lucide-react";
import { cn } from "@/lib/utils";

const MagneticButton = () => {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Magnetic Buttons</h2>
        <p className="text-muted-foreground">Hover near the button to see the magnetic effect</p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-8">
        <MagneticButtonItem variant="primary">
          <Sparkles className="w-5 h-5" />
          Get Started
        </MagneticButtonItem>
        
        <MagneticButtonItem variant="secondary">
          <Rocket className="w-5 h-5" />
          Launch
        </MagneticButtonItem>
        
        <MagneticButtonItem variant="outline">
          <Download className="w-5 h-5" />
          Download
        </MagneticButtonItem>
      </div>
      
      {/* Icon-only magnetic buttons */}
      <div className="flex gap-4">
        {[ArrowRight, Sparkles, Rocket].map((Icon, i) => (
          <MagneticIconButton key={i}>
            <Icon className="w-5 h-5" />
          </MagneticIconButton>
        ))}
      </div>
    </div>
  );
};

const MagneticButtonItem = ({ 
  children, 
  variant = "primary" 
}: { 
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Stronger magnetic effect
    const x = (e.clientX - centerX) * 0.3;
    const y = (e.clientY - centerY) * 0.3;
    
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const variants = {
    primary: "bg-primary text-primary-foreground shadow-lg shadow-primary/25",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border-2 border-primary text-primary hover:bg-primary/10",
  };

  return (
    <motion.button
      ref={buttonRef}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 15 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors",
        variants[variant]
      )}
    >
      {/* Content with inner movement */}
      <motion.span
        className="flex items-center gap-2"
        animate={{ x: position.x * 0.5, y: position.y * 0.5 }}
        transition={{ type: "spring", stiffness: 350, damping: 15 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
};

const MagneticIconButton = ({ children }: { children: React.ReactNode }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    setPosition({
      x: (e.clientX - centerX) * 0.4,
      y: (e.clientY - centerY) * 0.4,
    });
  };

  return (
    <motion.button
      ref={buttonRef}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      whileTap={{ scale: 0.9 }}
      className="w-12 h-12 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center text-foreground transition-colors"
    >
      <motion.span
        animate={{ x: position.x * 0.3, y: position.y * 0.3 }}
        transition={{ type: "spring", stiffness: 350, damping: 15 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
};

export const MagneticButtonCode = `import { useState, useRef } from "react";
import { motion } from "framer-motion";

const MagneticButton = ({ children }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setPosition({
      x: (e.clientX - centerX) * 0.3,
      y: (e.clientY - centerY) * 0.3,
    });
  };

  return (
    <motion.button
      ref={ref}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      className="px-6 py-3 bg-primary text-primary-foreground rounded-xl"
    >
      {children}
    </motion.button>
  );
};`;

export default MagneticButton;
