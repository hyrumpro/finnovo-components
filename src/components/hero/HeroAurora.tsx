import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Check, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  "Unlimited team members",
  "Advanced analytics",
  "Priority support 24/7",
];

const HeroAurora = () => {
  return (
    <section className="w-full min-h-[90vh] py-20 md:py-32 bg-background relative overflow-hidden flex items-center">
      {/* Aurora Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/2 -left-1/4 w-[80%] h-[80%] rounded-full bg-gradient-to-br from-primary/30 via-purple-500/20 to-transparent blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
            scale: [1.2, 1, 1.2],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-1/2 -right-1/4 w-[70%] h-[70%] rounded-full bg-gradient-to-tl from-purple-500/25 via-primary/20 to-transparent blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 w-[40%] h-[40%] rounded-full bg-gradient-to-t from-cyan-500/15 to-transparent blur-3xl"
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <Badge
            variant="outline"
            className="px-4 py-2 text-sm font-medium border-primary/30 bg-background/50 backdrop-blur-sm"
          >
            <Sparkles className="w-3.5 h-3.5 mr-2 text-primary" />
            Now with AI-powered insights
          </Badge>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight leading-[1.1] mb-6"
        >
          The platform for
          <br />
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-primary via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              modern teams
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-purple-500 to-cyan-500 rounded-full origin-left"
            />
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
        >
          Streamline your workflow, collaborate seamlessly, and ship faster with the tools 
          that top companies trust.
        </motion.p>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-10"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-center gap-2"
            >
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-3 h-3 text-primary" />
              </div>
              <span className="text-sm text-foreground">{feature}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button size="lg" className="gap-2 h-12 px-8 text-base shadow-lg shadow-primary/25">
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="gap-2 h-12 px-8 text-base bg-card border-border hover:bg-accent">
            <Play className="w-4 h-4 fill-current" />
            Watch Demo
          </Button>
        </motion.div>

        {/* Product Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-purple-500/20 to-cyan-500/20 rounded-3xl blur-xl" />
          <div className="relative bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 md:p-8 shadow-2xl">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Active Users", value: "12.5K", change: "+23%" },
                { label: "Revenue", value: "$1.2M", change: "+18%" },
                { label: "Conversion", value: "4.8%", change: "+12%" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="text-center p-4 rounded-xl bg-muted/50"
                >
                  <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">{stat.label}</div>
                  <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    {stat.change}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroAurora;

export const HeroAuroraCode = `import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Check, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  "Unlimited team members",
  "Advanced analytics", 
  "Priority support 24/7",
];

const HeroAurora = () => (
  <section className="w-full min-h-[90vh] py-32 bg-background relative overflow-hidden flex items-center">
    {/* Aurora Background */}
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-1/2 -left-1/4 w-[80%] h-[80%] rounded-full bg-gradient-to-br from-primary/30 via-purple-500/20 to-transparent blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -100, 0], y: [0, 50, 0] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute -bottom-1/2 -right-1/4 w-[70%] h-[70%] rounded-full bg-gradient-to-tl from-purple-500/25 to-transparent blur-3xl"
      />
    </div>

    <div className="relative max-w-5xl mx-auto px-6 text-center">
      <Badge variant="outline" className="mb-8 px-4 py-2 bg-background/50 backdrop-blur-sm">
        <Sparkles className="w-3.5 h-3.5 mr-2 text-primary" />
        Now with AI-powered insights
      </Badge>

      <h1 className="text-6xl lg:text-7xl font-bold tracking-tight mb-6">
        The platform for
        <br />
        <span className="bg-gradient-to-r from-primary via-purple-500 to-cyan-500 bg-clip-text text-transparent">
          modern teams
        </span>
      </h1>

      <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
        Streamline your workflow and ship faster.
      </p>

      <div className="flex justify-center gap-4">
        <Button size="lg" className="gap-2">Get Started <ArrowRight /></Button>
        <Button size="lg" variant="outline" className="gap-2"><Play /> Watch Demo</Button>
      </div>
    </div>
  </section>
);`;