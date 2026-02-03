import { useState, useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Eye, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Total Revenue", value: 284930, prefix: "$", suffix: "", icon: DollarSign, trend: 12.5, color: "from-emerald-500 to-green-600" },
  { label: "Active Users", value: 18492, prefix: "", suffix: "", icon: Users, trend: 8.2, color: "from-blue-500 to-indigo-600" },
  { label: "Orders", value: 4832, prefix: "", suffix: "", icon: ShoppingCart, trend: -3.1, color: "from-violet-500 to-purple-600" },
  { label: "Page Views", value: 892451, prefix: "", suffix: "", icon: Eye, trend: 24.8, color: "from-orange-500 to-amber-600" },
];

const AnimatedNumber = ({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) => {
  const spring = useSpring(0, { stiffness: 50, damping: 20 });
  const display = useTransform(spring, (current) => `${prefix}${Math.floor(current).toLocaleString()}${suffix}`);

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
};

const AnimatedCounter = () => {
  const [counters, setCounters] = useState(stats.map(s => s.value));
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setCounters(stats.map(s => s.value + Math.floor(Math.random() * s.value * 0.1)));
      setIsRefreshing(false);
    }, 500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Dashboard Stats</h2>
          <p className="text-muted-foreground text-sm">Real-time animated counters</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={refresh}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium"
        >
          <RefreshCw className={cn("w-4 h-4", isRefreshing && "animate-spin")} />
          Refresh
        </motion.button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-card border border-border rounded-2xl p-5 relative overflow-hidden group"
          >
            {/* Background gradient on hover */}
            <div className={cn(
              "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity",
              stat.color
            )} />
            
            <div className="relative">
              {/* Icon */}
              <div className={cn(
                "w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4 shadow-lg",
                stat.color
              )}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              
              {/* Value */}
              <div className="text-2xl font-bold text-foreground mb-1">
                <AnimatedNumber value={counters[index]} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              
              {/* Label */}
              <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
              
              {/* Trend */}
              <div className={cn(
                "flex items-center gap-1 text-sm font-medium",
                stat.trend >= 0 ? "text-emerald-500" : "text-red-500"
              )}>
                {stat.trend >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span>{Math.abs(stat.trend)}%</span>
                <span className="text-muted-foreground font-normal">vs last week</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const AnimatedCounterCode = `import { useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

const AnimatedNumber = ({ value }) => {
  const spring = useSpring(0, { stiffness: 50, damping: 20 });
  const display = useTransform(spring, (v) => Math.floor(v).toLocaleString());

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
};

const AnimatedCounter = () => {
  return (
    <div className="text-4xl font-bold">
      $<AnimatedNumber value={284930} />
    </div>
  );
};`;

export default AnimatedCounter;
