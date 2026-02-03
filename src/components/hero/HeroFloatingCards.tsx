import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle2, Sparkles, TrendingUp, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingCards = [
  { icon: TrendingUp, value: "+127%", label: "Growth", position: "top-20 -left-4" },
  { icon: Clock, value: "2.5s", label: "Load Time", position: "top-40 -right-8" },
  { icon: Star, value: "4.9", label: "Rating", position: "bottom-32 -left-8" },
];

const HeroFloatingCards = () => {
  return (
    <section className="w-full py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-primary/5 to-transparent rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Introducing v2.0</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight mb-6">
              The future of{" "}
              <span className="relative">
                <span className="relative z-10">productivity</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="absolute bottom-2 left-0 right-0 h-3 bg-primary/20 -z-0 origin-left"
                />
              </span>{" "}
              is here
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Streamline your workflow with AI-powered tools that adapt to how you work. 
              Join over 50,000 teams already using our platform.
            </p>

            {/* Features list */}
            <div className="space-y-3 mb-8">
              {["Unlimited projects & collaborators", "AI-powered automation", "24/7 priority support"].map(
                (feature, i) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-foreground">{feature}</span>
                  </motion.div>
                )
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="gap-2 h-12 px-6">
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 h-12 px-6 border-border bg-card hover:bg-accent">
                <Play className="w-4 h-4 fill-current" />
                Watch Video
              </Button>
            </div>
          </motion.div>

          {/* Right - Visual with Floating Cards */}
          <div className="relative h-[500px] hidden lg:block">
            {/* Main visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="absolute inset-8 rounded-3xl bg-gradient-to-br from-muted via-card to-muted border border-border shadow-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(var(--primary-rgb),0.1),transparent)]" />
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-10 h-10 text-primary" />
                  </div>
                  <p className="text-lg font-medium text-foreground">Dashboard Preview</p>
                  <p className="text-sm text-muted-foreground">Your workspace</p>
                </div>
              </div>
            </motion.div>

            {/* Floating metric cards */}
            {floatingCards.map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.15 }}
                className={`absolute ${card.position} bg-card border border-border rounded-xl p-4 shadow-lg z-10`}
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 + index * 0.5, ease: "easeInOut" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <card.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-foreground">{card.value}</div>
                      <div className="text-xs text-muted-foreground">{card.label}</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroFloatingCards;

export const HeroFloatingCardsCode = `import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingCards = [
  { icon: TrendingUp, value: "+127%", label: "Growth", position: "top-20 -left-4" },
  // ... more cards
];

const HeroFloatingCards = () => (
  <section className="w-full py-32 bg-background relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-full blur-3xl" />
    
    <div className="relative max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Introducing v2.0</span>
          </div>
          
          <h1 className="text-5xl font-bold mb-6">The future of productivity is here</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Streamline your workflow with AI-powered tools.
          </p>
          
          <div className="flex gap-4">
            <Button size="lg">Start Free Trial <ArrowRight /></Button>
            <Button size="lg" variant="ghost"><Play /> Watch Video</Button>
          </div>
        </div>
        
        <div className="relative h-[500px]">
          {/* Floating cards with motion */}
        </div>
      </div>
    </div>
  </section>
);`;
