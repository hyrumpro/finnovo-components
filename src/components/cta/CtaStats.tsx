import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "10K+", label: "Active Users" },
  { value: "99.9%", label: "Uptime" },
  { value: "50M+", label: "API Requests" },
  { value: "4.9/5", label: "User Rating" },
];

const CtaStats = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
          Trusted by developers worldwide
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10 text-sm md:text-base">
          Join thousands of teams shipping faster with our platform.
        </p>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="p-6 rounded-xl bg-muted/50"
            >
              <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <Button size="lg" className="gap-2">
          Start Building Today
          <ArrowRight className="w-4 h-4" />
        </Button>
      </motion.div>
    </div>
  );
};

export default CtaStats;

export const CtaStatsCode = `import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "10K+", label: "Active Users" },
  { value: "99.9%", label: "Uptime" },
  { value: "50M+", label: "API Requests" },
  { value: "4.9/5", label: "User Rating" },
];

const CtaStats = () => (
  <div className="text-center">
    <h2 className="text-4xl font-bold mb-4">Trusted by developers worldwide</h2>
    <p className="text-muted-foreground max-w-xl mx-auto mb-10">
      Join thousands of teams shipping faster.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
      {stats.map((stat) => (
        <div key={stat.label} className="p-6 rounded-xl bg-muted/50">
          <div className="text-3xl font-bold mb-1">{stat.value}</div>
          <div className="text-sm text-muted-foreground">{stat.label}</div>
        </div>
      ))}
    </div>

    <Button size="lg" className="gap-2">Start Building Today <ArrowRight className="w-4 h-4" /></Button>
  </div>
);`;
