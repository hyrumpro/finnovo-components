import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Bell, Phone, Mail, Camera, Settings, Wifi, Bluetooth, Moon, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

const apps = [
  { icon: Phone, label: "Phone", color: "bg-primary", notifications: 3 },
  { icon: Mail, label: "Mail", color: "bg-accent", notifications: 12 },
  { icon: Camera, label: "Camera", color: "bg-muted", notifications: 0 },
  { icon: Settings, label: "Settings", color: "bg-secondary", notifications: 1 },
];

const toggles = [
  { icon: Wifi, label: "Wi-Fi", active: true },
  { icon: Bluetooth, label: "Bluetooth", active: false },
  { icon: Moon, label: "Focus", active: true },
  { icon: Volume2, label: "Sound", active: true },
];

const FrostedPanel = () => {
  const [activeToggles, setActiveToggles] = useState<Record<string, boolean>>({
    "Wi-Fi": true,
    "Bluetooth": false,
    "Focus": true,
    "Sound": true,
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [3, -3]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-3, 3]), { stiffness: 300, damping: 30 });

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
  };

  return (
    <div className="flex items-center justify-center min-h-[550px] p-8 relative overflow-hidden">
      {/* Apple-style animated mesh gradient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, 40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{
            x: [0, -60, 0],
            y: [0, -30, 0],
            scale: [1.1, 1, 1.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -right-40 w-[450px] h-[450px] bg-accent/20 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-secondary/30 rounded-full blur-[60px]"
        />
      </div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full max-w-sm perspective-1000"
      >
        {/* Main glass card */}
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/10 dark:shadow-black/30">
          {/* Multi-layer glass effect */}
          <div className="absolute inset-0 bg-card/90 backdrop-blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-muted/40 via-muted/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-muted/20 to-transparent" />
          
          {/* Subtle noise texture for depth */}
          <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%" height="100%" filter="url(%23noise)"/%3E%3C/svg%3E")' }} />
          
          {/* Inner border */}
          <div className="absolute inset-[0.5px] rounded-[2.5rem] border border-border/50" />
          <div className="absolute inset-[0.5px] rounded-[2.5rem] bg-gradient-to-b from-muted/30 to-transparent opacity-50" style={{ maskImage: 'linear-gradient(to bottom, black, transparent 50%)' }} />
          
          {/* Content */}
          <div className="relative p-6 space-y-6" style={{ transform: "translateZ(20px)" }}>
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Good morning</p>
                <h2 className="text-xl font-semibold text-foreground tracking-tight">Welcome back</h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="relative w-10 h-10 rounded-full bg-muted/80 backdrop-blur-xl flex items-center justify-center border border-border/50 shadow-lg shadow-black/5"
              >
                <Bell className="w-5 h-5 text-foreground" />
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full text-[10px] font-bold text-destructive-foreground flex items-center justify-center shadow-lg shadow-destructive/30"
                >
                  5
                </motion.span>
              </motion.button>
            </div>
            
            {/* Quick toggles - Apple Control Center style */}
            <div className="grid grid-cols-4 gap-2.5">
              {toggles.map((toggle) => (
                <motion.button
                  key={toggle.label}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveToggles(prev => ({
                    ...prev,
                    [toggle.label]: !prev[toggle.label]
                  }))}
                  className={cn(
                    "aspect-square rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-all duration-300 border",
                    activeToggles[toggle.label]
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30 border-primary/50"
                      : "bg-muted/60 border-border/50 text-foreground hover:bg-muted"
                  )}
                >
                  <toggle.icon className="w-5 h-5" />
                  <span className="text-[9px] font-medium">{toggle.label}</span>
                </motion.button>
              ))}
            </div>
            
            {/* Apps grid */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Quick Access</h3>
              <div className="grid grid-cols-4 gap-4">
                {apps.map((app, index) => (
                  <motion.button
                    key={app.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.12, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className={cn(
                      "relative w-14 h-14 rounded-[18px] shadow-lg flex items-center justify-center",
                      app.color
                    )} style={{ boxShadow: '0 8px 20px -4px rgba(0,0,0,0.2)' }}>
                      <app.icon className="w-7 h-7 text-primary-foreground" />
                      {app.notifications > 0 && (
                        <motion.span 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 bg-destructive rounded-full text-[10px] font-bold text-destructive-foreground flex items-center justify-center shadow-lg"
                        >
                          {app.notifications}
                        </motion.span>
                      )}
                    </div>
                    <span className="text-[11px] font-medium text-foreground">{app.label}</span>
                  </motion.button>
                ))}
              </div>
            </div>
            
            {/* Now playing card - frosted glass */}
            <motion.div
              whileHover={{ scale: 1.02, y: -2 }}
              className="relative rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="absolute inset-0 bg-primary/90 backdrop-blur-xl" />
              <div className="absolute inset-0 bg-gradient-to-b from-muted/20 to-transparent" />
              <div className="relative p-4 flex items-center gap-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 rounded-full bg-muted/30 backdrop-blur flex items-center justify-center shadow-inner"
                >
                  <div className="w-4 h-4 rounded-full bg-primary-foreground shadow-lg" />
                </motion.div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-primary-foreground truncate">Starlight Dreams</p>
                  <p className="text-xs text-primary-foreground/70">Cosmic Waves</p>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [6, 18, 6] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                      className="w-1 bg-primary-foreground rounded-full"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const FrostedPanelCode = `import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const FrostedPanel = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [3, -3]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-3, 3]), { stiffness: 300, damping: 30 });

  return (
    <div className="relative overflow-hidden">
      {/* Animated mesh gradient background */}
      <motion.div
        animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute w-[500px] h-[500px] bg-gradient-to-br from-violet-500/25 to-fuchsia-500/25 rounded-full blur-[80px]"
      />
      
      {/* Frosted glass card with 3D tilt */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-[2.5rem] overflow-hidden"
      >
        {/* Multi-layer glass effect */}
        <div className="absolute inset-0 bg-white/70 dark:bg-black/50 backdrop-blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-white/5" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent" />
        <div className="absolute inset-[0.5px] rounded-[2.5rem] border border-white/40" />
        
        <div className="relative p-6" style={{ transform: "translateZ(20px)" }}>
          {/* Content */}
        </div>
      </motion.div>
    </div>
  );
};`;

export default FrostedPanel;