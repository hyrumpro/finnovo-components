import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Home, Search, Folder, Mail, Calendar, Settings, Music, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const apps = [
  { icon: Home, label: "Home", color: "from-blue-400 to-blue-600" },
  { icon: Search, label: "Search", color: "from-gray-400 to-gray-600" },
  { icon: Folder, label: "Files", color: "from-cyan-400 to-blue-500" },
  { icon: Mail, label: "Mail", color: "from-blue-500 to-indigo-600" },
  { icon: Calendar, label: "Calendar", color: "from-red-400 to-red-600" },
  { icon: ImageIcon, label: "Photos", color: "from-gradient-rainbow" },
  { icon: Music, label: "Music", color: "from-pink-500 to-rose-600" },
  { icon: Settings, label: "Settings", color: "from-gray-500 to-gray-700" },
];

const DockIcon = ({ 
  app, 
  mouseX,
  index 
}: { 
  app: typeof apps[0]; 
  mouseX: any;
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const distance = useTransform(mouseX, (val: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return 150;
    return val - rect.left - rect.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [48, 80, 48]);
  const width = useSpring(widthSync, { stiffness: 400, damping: 25 });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative aspect-square"
    >
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
        className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-popover text-popover-foreground text-xs font-medium rounded-md shadow-lg whitespace-nowrap border border-border"
      >
        {app.label}
      </motion.div>
      
      {/* Icon */}
      <motion.div
        whileTap={{ scale: 0.9 }}
        className={cn(
          "w-full h-full rounded-xl bg-gradient-to-br flex items-center justify-center shadow-lg cursor-pointer",
          app.color === "from-gradient-rainbow" 
            ? "bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500"
            : `bg-gradient-to-br ${app.color}`
        )}
      >
        <app.icon className="w-1/2 h-1/2 text-white" />
      </motion.div>
      
      {/* Bounce indicator on hover */}
      {isHovered && (
        <motion.div
          layoutId="dock-indicator"
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-foreground"
        />
      )}
    </motion.div>
  );
};

const FloatingDock = () => {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">macOS-Style Dock</h2>
        <p className="text-muted-foreground">Hover over icons for magnification effect</p>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex items-end gap-2 px-4 py-3 bg-card/80 backdrop-blur-2xl border border-border rounded-2xl shadow-2xl"
      >
        {apps.map((app, index) => (
          <DockIcon key={app.label} app={app} mouseX={mouseX} index={index} />
        ))}
      </motion.div>
      
      {/* Simplified version */}
      <div className="mt-8 w-full max-w-md">
        <p className="text-sm text-muted-foreground mb-3 text-center">Simple Version</p>
        <div className="flex items-center justify-center gap-3 p-3 bg-card border border-border rounded-2xl">
          {apps.slice(0, 5).map((app) => (
            <motion.button
              key={app.label}
              whileHover={{ scale: 1.2, y: -8 }}
              whileTap={{ scale: 0.9 }}
              className={cn(
                "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-lg",
                app.color === "from-gradient-rainbow"
                  ? "bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500"
                  : `bg-gradient-to-br ${app.color}`
              )}
            >
              <app.icon className="w-6 h-6 text-white" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const FloatingDockCode = `import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const DockIcon = ({ icon: Icon, mouseX }) => {
  const ref = useRef(null);
  
  const distance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect();
    return val - rect.left - rect.width / 2;
  });

  const width = useSpring(
    useTransform(distance, [-150, 0, 150], [48, 80, 48]),
    { stiffness: 400, damping: 25 }
  );

  return (
    <motion.div ref={ref} style={{ width }} className="aspect-square">
      <Icon className="w-1/2 h-1/2" />
    </motion.div>
  );
};

const FloatingDock = () => {
  const mouseX = useMotionValue(Infinity);
  
  return (
    <div onMouseMove={(e) => mouseX.set(e.clientX)}>
      {apps.map(app => <DockIcon key={app} mouseX={mouseX} icon={app.icon} />)}
    </div>
  );
};`;

export default FloatingDock;
