import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const products = [
  {
    title: "Pro Subscription",
    price: "$29/mo",
    image: "🚀",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    title: "Premium Bundle",
    price: "$99/mo",
    image: "💎",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "Enterprise Plan",
    price: "Custom",
    image: "🏢",
    gradient: "from-cyan-500 to-blue-600",
  },
];

const TiltCard = () => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">3D Tilt Cards</h2>
        <p className="text-muted-foreground">Hover and move your cursor to see the 3D tilt effect</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <TiltCardItem key={product.title} product={product} index={index} />
        ))}
      </div>
    </div>
  );
};

const TiltCardItem = ({ product, index }: { product: typeof products[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  // Motion values for smooth 3D rotation
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Spring config for smooth animation
  const springConfig = { damping: 20, stiffness: 300 };
  
  // Transform mouse position to rotation with springs
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);
  
  // Glare effect position
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), springConfig);
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    const normalizedY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normalizedX);
    mouseY.set(normalizedY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className="relative cursor-pointer"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative bg-card border border-border rounded-2xl overflow-hidden"
      >
        {/* Gradient background */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-10 transition-opacity duration-300",
          product.gradient,
          isHovered && "opacity-25"
        )} />
        
        {/* Dynamic glare effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.25) 0%, transparent 50%)`
            ),
            opacity: isHovered ? 1 : 0,
          }}
        />
        
        {/* Shine edge effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            boxShadow: isHovered 
              ? "inset 0 0 30px rgba(255,255,255,0.1), 0 25px 50px -12px rgba(0,0,0,0.25)"
              : "none",
            transition: "box-shadow 0.3s ease",
          }}
        />
        
        <motion.div 
          className="relative p-6"
          style={{ 
            transform: "translateZ(40px)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Badge */}
          <motion.div 
            className="flex items-center justify-between mb-6"
            style={{ transform: "translateZ(20px)" }}
          >
            <span className={cn(
              "px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r text-white shadow-lg",
              product.gradient
            )}>
              {index === 1 ? "Most Popular" : index === 2 ? "Enterprise" : "Starter"}
            </span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={cn(
                    "w-3 h-3",
                    i < 4 + index ? "text-amber-400 fill-amber-400" : "text-muted-foreground"
                  )} 
                />
              ))}
            </div>
          </motion.div>
          
          {/* Product image - floats higher on hover */}
          <motion.div
            className="text-6xl mb-6 text-center"
            style={{ 
              transform: "translateZ(60px)",
            }}
            animate={{
              y: isHovered ? -8 : 0,
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {product.image}
          </motion.div>
          
          {/* Details */}
          <motion.div 
            className="space-y-2 mb-6"
            style={{ transform: "translateZ(30px)" }}
          >
            <h3 className="text-xl font-bold text-foreground">{product.title}</h3>
            <p className="text-2xl font-bold text-primary">{product.price}</p>
          </motion.div>
          
          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "w-full py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 bg-gradient-to-r shadow-lg",
              product.gradient
            )}
            style={{ transform: "translateZ(50px)" }}
          >
            Get Started
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export const TiltCardCode = `import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const TiltCard = () => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 20, stiffness: 300 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    const normalizedY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normalizedX);
    mouseY.set(normalizedY);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); setIsHovered(false); }}
      style={{ perspective: 1000, transformStyle: "preserve-3d" }}
    >
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        <div style={{ transform: "translateZ(40px)" }}>
          {/* Your content with translateZ for depth layers */}
        </div>
      </motion.div>
    </motion.div>
  );
};`;

export default TiltCard;
