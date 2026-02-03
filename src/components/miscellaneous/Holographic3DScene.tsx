import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Layers, Cpu, Zap, Globe } from "lucide-react";

const Holographic3DScene = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Holographic 3D Scene</h2>
        <p className="text-muted-foreground">Move your cursor to explore the depth</p>
      </div>

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
        className="relative h-80 rounded-3xl overflow-hidden cursor-crosshair"
        style={{ perspective: "1000px" }}
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950 via-indigo-950 to-purple-950" />
        
        {/* Animated grid */}
        <motion.div
          animate={{ y: [0, -50, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
            transform: `perspective(500px) rotateX(60deg) scale(2.5) translateY(${mousePos.y * 20}px)`,
          }}
        />

        {/* Floating layers */}
        {[0, 1, 2].map((layer) => (
          <motion.div
            key={layer}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `translate(-50%, -50%) translateZ(${50 + layer * 30}px) 
                         rotateX(${mousePos.y * -15}deg) rotateY(${mousePos.x * 15}deg)
                         translateX(${mousePos.x * (10 + layer * 5)}px) translateY(${mousePos.y * (10 + layer * 5)}px)`,
              transformStyle: "preserve-3d",
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20 + layer * 5, repeat: Infinity, ease: "linear" }}
              className={`w-${32 - layer * 8} h-${32 - layer * 8} rounded-2xl border-2 
                         ${layer === 0 ? "border-violet-500/50 w-32 h-32" : ""}
                         ${layer === 1 ? "border-cyan-500/50 w-24 h-24" : ""}
                         ${layer === 2 ? "border-pink-500/50 w-16 h-16" : ""}
                         backdrop-blur-sm bg-white/5`}
              style={{
                boxShadow: layer === 0 
                  ? "0 0 40px rgba(139, 92, 246, 0.4), inset 0 0 20px rgba(139, 92, 246, 0.2)"
                  : layer === 1
                  ? "0 0 30px rgba(6, 182, 212, 0.4), inset 0 0 15px rgba(6, 182, 212, 0.2)"
                  : "0 0 20px rgba(236, 72, 153, 0.4), inset 0 0 10px rgba(236, 72, 153, 0.2)",
              }}
            />
          </motion.div>
        ))}

        {/* Central orb */}
        <motion.div
          className="absolute left-1/2 top-1/2"
          style={{
            transform: `translate(-50%, -50%) translateZ(100px) 
                       translateX(${mousePos.x * 25}px) translateY(${mousePos.y * 25}px)`,
          }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 via-cyan-400 to-pink-500 flex items-center justify-center"
            style={{
              boxShadow: "0 0 60px rgba(139, 92, 246, 0.6), 0 0 100px rgba(6, 182, 212, 0.4)",
            }}
          >
            <Globe className="w-8 h-8 text-white" />
          </motion.div>
        </motion.div>

        {/* Floating icons */}
        {[
          { Icon: Cpu, x: -120, y: -60, delay: 0 },
          { Icon: Zap, x: 120, y: -40, delay: 0.5 },
          { Icon: Layers, x: -100, y: 60, delay: 1 },
        ].map(({ Icon, x, y, delay }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
            transition={{ 
              opacity: { delay: delay * 0.3 },
              y: { duration: 3, repeat: Infinity, delay }
            }}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `translate(-50%, -50%) translateX(${x + mousePos.x * 15}px) translateY(${y + mousePos.y * 15}px)`,
            }}
          >
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
              <Icon className="w-5 h-5 text-white" />
            </div>
          </motion.div>
        ))}

        {/* Scan line effect */}
        <motion.div
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50"
        />
      </div>
    </div>
  );
};

export const Holographic3DSceneCode = `import { useState, useRef } from "react";
import { motion } from "framer-motion";

const Holographic3DScene = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  };

  return (
    <div ref={ref} onMouseMove={handleMouseMove} style={{ perspective: "1000px" }}>
      <motion.div
        style={{
          transform: \`translateZ(100px) 
            translateX(\${mousePos.x * 25}px) 
            translateY(\${mousePos.y * 25}px)\`,
        }}
      >
        {/* Floating elements with depth */}
      </motion.div>
    </div>
  );
};`;

export default Holographic3DScene;
