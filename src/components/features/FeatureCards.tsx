import { motion } from "framer-motion";
import { Zap, Shield, Headphones, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for speed with sub-100ms response times worldwide.",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "Enterprise-level encryption and security protocols.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock expert assistance whenever you need it.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Deploy to 200+ edge locations in seconds.",
    gradient: "from-purple-500 to-pink-500",
  },
];

const FeatureCards = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Why choose us?
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Everything you need to build modern applications at scale.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="h-full bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg group">
              <CardContent className="p-6">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FeatureCards;

export const FeatureCardsCode = `import { motion } from "framer-motion";
import { Zap, Shield, Headphones, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  { icon: Zap, title: "Lightning Fast", description: "Optimized for speed...", gradient: "from-yellow-500 to-orange-500" },
  { icon: Shield, title: "Bank-Grade Security", description: "Enterprise-level...", gradient: "from-green-500 to-emerald-500" },
  { icon: Headphones, title: "24/7 Support", description: "Round-the-clock...", gradient: "from-blue-500 to-cyan-500" },
  { icon: Globe, title: "Global Scale", description: "Deploy to 200+...", gradient: "from-purple-500 to-pink-500" },
];

const FeatureCards = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    {features.map((feature, index) => (
      <motion.div
        key={feature.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <Card className="hover:border-primary/50 transition-all group">
          <CardContent className="p-6">
            <div className={\`w-12 h-12 rounded-xl bg-gradient-to-br \${feature.gradient} flex items-center justify-center mb-4\`}>
              <feature.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold mb-2">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.description}</p>
          </CardContent>
        </Card>
      </motion.div>
    ))}
  </div>
);`;
