import { motion } from "framer-motion";
import { Play, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const FeatureHero = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 p-8 md:p-12">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl" />

        <div className="relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white/90 text-sm font-medium mb-6"
          >
            <Star className="w-3.5 h-3.5 fill-white" />
            Rated #1 Developer Tool
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight"
          >
            Build faster,
            <br />
            ship with confidence
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/80 mb-8 max-w-lg"
          >
            The all-in-one platform for modern development teams. From idea to production in minutes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 gap-2 shadow-lg"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white gap-2 backdrop-blur-sm"
            >
              <Play className="w-4 h-4 fill-current" />
              Watch Demo
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-white/20"
          >
            {[
              { value: "50K+", label: "Developers" },
              { value: "99.9%", label: "Uptime" },
              { value: "2M+", label: "Deployments" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FeatureHero;

export const FeatureHeroCode = `import { motion } from "framer-motion";
import { Play, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const FeatureHero = () => (
  <div className="rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-12">
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
      className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-sm mb-6">
      <Star className="w-3.5 h-3.5 fill-white" /> Rated #1 Developer Tool
    </motion.div>

    <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="text-4xl font-bold text-white mb-4">
      Build faster,<br/>ship with confidence
    </motion.h2>

    <div className="flex gap-4">
      <Button className="bg-white text-primary">Get Started <ArrowRight /></Button>
      <Button variant="outline" className="border-white/30 text-white">
        <Play /> Watch Demo
      </Button>
    </div>

    <div className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-white/20">
      {[{ value: "50K+", label: "Developers" }, ...].map((stat) => (
        <div key={stat.label} className="text-center text-white">
          <div className="text-3xl font-bold">{stat.value}</div>
          <div className="text-sm opacity-60">{stat.label}</div>
        </div>
      ))}
    </div>
  </div>
);`;
