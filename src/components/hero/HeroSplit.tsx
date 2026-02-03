import { motion } from "framer-motion";
import { ArrowRight, Play, Users, Sparkles, Star, Zap, TrendingUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "50K+", label: "Templates" },
  { value: "10s", label: "Avg. Creation" },
  { value: "4.9/5", label: "User Rating" },
];

const HeroSplit = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-foreground font-medium">AI-Powered Platform</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6 leading-[1.1]">
              Create Stunning
              <br />
              <span className="bg-gradient-to-r from-primary via-primary to-purple-500 bg-clip-text text-transparent">
                AI Portraits
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Transform your photos into artistic masterpieces with our cutting-edge AI technology. 
              Create unique portraits in over 50+ professional styles.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Button size="lg" className="gap-2 h-12 px-6">
                Start Creating Free
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 h-12 px-6 border-border bg-background hover:bg-muted">
                <Play className="w-4 h-4 fill-current" />
                Watch Demo
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary/60 border-2 border-background flex items-center justify-center"
                  >
                    <Users className="w-3.5 h-3.5 text-primary-foreground" />
                  </motion.div>
                ))}
              </div>
              <div className="text-sm">
                <span className="font-semibold text-foreground">1M+ creators</span>
                <span className="text-muted-foreground"> trust our platform</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-border">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-bold text-foreground">{stat.value}</span>
                  <span className="text-muted-foreground text-sm">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            {/* Main Visual Card */}
            <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-purple-600 p-1 shadow-2xl shadow-primary/20">
              <div className="w-full h-full rounded-[22px] bg-gradient-to-br from-primary/95 via-primary/80 to-purple-500 flex items-center justify-center relative overflow-hidden">
                {/* Background Elements */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/10 to-transparent" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute top-1/4 left-1/4 w-40 h-40 border border-primary-foreground/20 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="absolute bottom-1/4 right-1/4 w-28 h-28 border border-primary-foreground/20 rounded-full"
                />
                
                {/* Center Content */}
                <div className="relative z-10 text-center p-8">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-20 h-20 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 border border-primary-foreground/20"
                  >
                    <Sparkles className="w-10 h-10 text-primary-foreground" />
                  </motion.div>
                  <p className="text-primary-foreground font-semibold text-lg">AI-Powered</p>
                  <p className="text-primary-foreground/70 text-sm">Next-gen creation</p>
                </div>
              </div>
            </div>

            {/* Floating Badge - Top Left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -left-4 md:-left-8 top-16 bg-card border border-border rounded-xl p-3 shadow-lg"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-foreground block">10s</span>
                    <span className="text-xs text-muted-foreground">Generation</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating Badge - Top Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute -right-2 md:-right-6 top-32 bg-card border border-border rounded-xl p-3 shadow-lg"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-foreground block">4.9/5</span>
                    <span className="text-xs text-muted-foreground">Rating</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating Badge - Bottom Left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -left-2 md:-left-4 bottom-24 bg-card border border-border rounded-xl p-3 shadow-lg"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-foreground block">50K+</span>
                    <span className="text-xs text-muted-foreground">Styles</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating Badge - Bottom Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="absolute -right-2 md:-right-4 bottom-12 bg-card border border-border rounded-xl p-3 shadow-lg"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-blue-500" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-foreground block">Secure</span>
                    <span className="text-xs text-muted-foreground">Privacy first</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSplit;

export const HeroSplitCode = `import { motion } from "framer-motion";
import { ArrowRight, Play, Users, Sparkles, Star, Zap, TrendingUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "50K+", label: "Templates" },
  { value: "10s", label: "Avg. Creation" },
  { value: "4.9/5", label: "User Rating" },
];

const HeroSplit = () => (
  <section className="w-full py-24 bg-background overflow-hidden">
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-foreground font-medium">AI-Powered Platform</span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Create Stunning
            <br />
            <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              AI Portraits
            </span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Transform photos into artistic masterpieces with AI.
          </p>
          
          <div className="flex gap-4 mb-10">
            <Button size="lg" className="gap-2">Start Creating <ArrowRight /></Button>
            <Button size="lg" variant="outline" className="gap-2"><Play /> Watch Demo</Button>
          </div>
          
          <div className="flex gap-6 pt-6 border-t">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="font-bold">{stat.value}</span>
                <span className="text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-primary to-purple-600 p-1">
            {/* Visual content */}
          </div>
          {/* Floating cards with motion animations */}
        </div>
      </div>
    </div>
  </section>
);`;