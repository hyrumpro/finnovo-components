import { motion } from "framer-motion";
import { TrendingUp, Users, Globe, Clock } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "2M+",
    label: "Active Users",
    description: "Developers trust our platform",
    trend: "+24%",
    trendUp: true,
  },
  {
    icon: Globe,
    value: "150+",
    label: "Countries",
    description: "Global reach and coverage",
    trend: "+12",
    trendUp: true,
  },
  {
    icon: Clock,
    value: "99.99%",
    label: "Uptime",
    description: "Reliable infrastructure",
    trend: "SLA",
    trendUp: true,
  },
  {
    icon: TrendingUp,
    value: "$50M+",
    label: "Processed",
    description: "Transactions monthly",
    trend: "+180%",
    trendUp: true,
  },
];

const FeatureStats = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Trusted by thousands
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Numbers that speak for themselves.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative p-6 rounded-2xl border border-border bg-card overflow-hidden group hover:border-primary/50 transition-all"
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <stat.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <span className="text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
                  {stat.trend}
                </span>
              </div>

              <div className="text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-muted-foreground">
                {stat.description}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FeatureStats;

export const FeatureStatsCode = `import { motion } from "framer-motion";
import { TrendingUp, Users, Globe, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: "2M+", label: "Active Users", description: "Developers trust...", trend: "+24%" },
  { icon: Globe, value: "150+", label: "Countries", description: "Global reach...", trend: "+12" },
  // ... more stats
];

const FeatureStats = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {stats.map((stat, index) => (
      <motion.div
        key={stat.label}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="p-6 rounded-2xl border bg-card group hover:border-primary/50"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
            <stat.icon className="w-5 h-5 text-muted-foreground" />
          </div>
          <span className="text-xs text-green-500 bg-green-500/10 px-2 py-1 rounded-full">{stat.trend}</span>
        </div>
        <div className="text-3xl font-bold">{stat.value}</div>
        <div className="text-sm font-medium">{stat.label}</div>
        <div className="text-xs text-muted-foreground">{stat.description}</div>
      </motion.div>
    ))}
  </div>
);`;
