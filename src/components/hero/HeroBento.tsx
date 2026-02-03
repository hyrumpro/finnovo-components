import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, BarChart3, Users, Globe, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  { icon: Zap, label: "Lightning Fast", desc: "Sub-second responses" },
  { icon: Shield, label: "Enterprise Security", desc: "SOC2 compliant" },
  { icon: BarChart3, label: "Analytics", desc: "Real-time insights" },
  { icon: Users, label: "Team Ready", desc: "Built for collaboration" },
];

const HeroBento = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Main Content Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-primary/10 via-card to-card rounded-3xl p-8 md:p-10 border border-border row-span-2"
          >
            <Badge className="mb-6 bg-primary/10 text-primary border-0">
              ✨ New Release
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-6">
              Build products
              <br />
              <span className="text-primary">10x faster</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              The modern development platform that helps teams ship better products in record time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2 h-12 px-6">
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-6 border-border bg-card hover:bg-accent">
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-border">
              {[
                { value: "10K+", label: "Developers" },
                { value: "99.9%", label: "Uptime" },
                { value: "150ms", label: "Avg Response" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-card border border-border rounded-2xl p-5 cursor-pointer hover:border-primary/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{feature.label}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Bottom Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="bg-card border border-border rounded-2xl p-6 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[Globe, Layers, Users].map((Icon, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-muted border-2 border-background flex items-center justify-center"
                  >
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
              <div>
                <p className="font-medium text-foreground">Join 10,000+ teams</p>
                <p className="text-sm text-muted-foreground">Already shipping faster</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="gap-1">
              Learn more <ArrowRight className="w-3 h-3" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroBento;

export const HeroBentoCode = `import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, BarChart3, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  { icon: Zap, label: "Lightning Fast", desc: "Sub-second responses" },
  { icon: Shield, label: "Enterprise Security", desc: "SOC2 compliant" },
  { icon: BarChart3, label: "Analytics", desc: "Real-time insights" },
  { icon: Users, label: "Team Ready", desc: "Built for collaboration" },
];

const HeroBento = () => (
  <section className="w-full py-24 bg-background">
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Main Content */}
        <div className="bg-gradient-to-br from-primary/10 via-card to-card rounded-3xl p-10 border row-span-2">
          <Badge className="mb-6">✨ New Release</Badge>
          <h1 className="text-5xl font-bold mb-6">
            Build products <span className="text-primary">10x faster</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            The modern development platform.
          </p>
          <div className="flex gap-4">
            <Button size="lg">Get Started <ArrowRight /></Button>
            <Button size="lg" variant="outline">Watch Demo</Button>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 gap-4">
          {features.map((feature) => (
            <div key={feature.label} className="bg-card border rounded-2xl p-5">
              <feature.icon className="w-5 h-5 text-primary mb-4" />
              <h3 className="font-semibold">{feature.label}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);`;
