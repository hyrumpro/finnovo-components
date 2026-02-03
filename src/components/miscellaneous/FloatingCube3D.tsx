import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, Star, Zap, Heart, Diamond, Crown } from "lucide-react";

const faces = [
  { transform: "translateZ(60px)", icon: Sparkles, gradient: "from-violet-500 to-purple-600" },
  { transform: "rotateY(180deg) translateZ(60px)", icon: Star, gradient: "from-pink-500 to-rose-600" },
  { transform: "rotateY(-90deg) translateZ(60px)", icon: Zap, gradient: "from-amber-500 to-orange-600" },
  { transform: "rotateY(90deg) translateZ(60px)", icon: Heart, gradient: "from-red-500 to-pink-600" },
  { transform: "rotateX(90deg) translateZ(60px)", icon: Diamond, gradient: "from-cyan-500 to-blue-600" },
  { transform: "rotateX(-90deg) translateZ(60px)", icon: Crown, gradient: "from-emerald-500 to-green-600" },
];

const FloatingCube3D = () => {
  const [rotation, setRotation] = useState({ x: -20, y: 25 });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -40;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 40;
    setRotation({ x, y });
  };

  return (
    <div className="w-full max-w-lg mx-auto p-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Interactive 3D Cube</h2>
        <p className="text-muted-foreground">Drag your cursor to rotate the cube</p>
      </div>

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setRotation({ x: -20, y: 25 });
        }}
        className="relative h-80 flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{ perspective: "800px" }}
      >
        {/* Background glow */}
        <motion.div
          animate={{
            scale: isHovered ? 1.2 : 1,
            opacity: isHovered ? 0.6 : 0.3,
          }}
          className="absolute w-40 h-40 rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 blur-3xl"
        />

        {/* Orbiting particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ rotate: 360 }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear" }}
            className="absolute w-48 h-48"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              animate={{ scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              className="absolute w-2 h-2 rounded-full bg-white shadow-lg shadow-white/50"
              style={{
                left: `${50 + Math.cos((i / 6) * Math.PI * 2) * 45}%`,
                top: `${50 + Math.sin((i / 6) * Math.PI * 2) * 45}%`,
              }}
            />
          </motion.div>
        ))}

        {/* 3D Cube */}
        <motion.div
          animate={
            isHovered
              ? { rotateX: rotation.x, rotateY: rotation.y }
              : { rotateY: [0, 360], rotateX: -20 }
          }
          transition={
            isHovered
              ? { type: "spring", stiffness: 100, damping: 15 }
              : { duration: 20, repeat: Infinity, ease: "linear" }
          }
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-28 h-28"
        >
          {faces.map((face, i) => (
            <motion.div
              key={i}
              className={`absolute w-28 h-28 rounded-2xl bg-gradient-to-br ${face.gradient} 
                         flex items-center justify-center backface-hidden border border-white/30`}
              style={{
                transform: face.transform,
                transformStyle: "preserve-3d",
                boxShadow: "inset 0 0 30px rgba(255,255,255,0.2)",
              }}
            >
              <face.icon className="w-10 h-10 text-white drop-shadow-lg" />
            </motion.div>
          ))}

          {/* Inner glow */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              transform: "translateZ(0px)",
              background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
            }}
          />
        </motion.div>

        {/* Reflection */}
        <motion.div
          animate={
            isHovered
              ? { rotateX: 180 + rotation.x, rotateY: rotation.y, y: -120 }
              : { rotateX: 160, rotateY: [0, 360], y: -120 }
          }
          transition={
            isHovered
              ? { type: "spring", stiffness: 100, damping: 15 }
              : { duration: 20, repeat: Infinity, ease: "linear" }
          }
          style={{ transformStyle: "preserve-3d" }}
          className="absolute w-28 h-28 opacity-20 blur-sm"
        >
          {faces.slice(0, 3).map((face, i) => (
            <div
              key={i}
              className={`absolute w-28 h-28 rounded-2xl bg-gradient-to-br ${face.gradient}`}
              style={{ transform: face.transform }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export const FloatingCube3DCode = `import { useState, useRef } from "react";
import { motion } from "framer-motion";

const faces = [
  { transform: "translateZ(60px)", gradient: "from-violet-500 to-purple-600" },
  { transform: "rotateY(180deg) translateZ(60px)", gradient: "from-pink-500 to-rose-600" },
  // ... more faces
];

const FloatingCube3D = () => {
  const [rotation, setRotation] = useState({ x: -20, y: 25 });
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -40;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 40;
    setRotation({ x, y });
  };

  return (
    <div 
      ref={ref} 
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: "800px" }}
    >
      <motion.div
        animate={
          isHovered
            ? { rotateX: rotation.x, rotateY: rotation.y }
            : { rotateY: [0, 360], rotateX: -20 }
        }
        transition={
          isHovered
            ? { type: "spring", stiffness: 100, damping: 15 }
            : { duration: 20, repeat: Infinity, ease: "linear" }
        }
        style={{ transformStyle: "preserve-3d" }}
      >
        {faces.map((face, i) => (
          <div key={i} style={{ transform: face.transform }} className={face.gradient} />
        ))}
      </motion.div>
    </div>
  );
};`;

export default FloatingCube3D;
