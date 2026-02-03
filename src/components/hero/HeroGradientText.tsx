import { motion } from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const trustedLogos = [
  { name: "Stripe", icon: "S" },
  { name: "GitHub", icon: Github },
  { name: "Vercel", icon: "V" },
  { name: "Linear", icon: "L" },
  { name: "Figma", icon: "F" },
];

const HeroGradientText = () => {
  return (
    <section className="w-full py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Announcement Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex justify-center mb-8"
        >
          <Badge
            variant="outline"
            className="px-4 py-1.5 text-sm font-medium border-primary/30 bg-primary/5 hover:bg-primary/10 cursor-pointer transition-colors"
          >
            New: Analytics Dashboard Released →
          </Badge>
        </motion.div>

        {/* Headline with Gradient */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
            Analytics that help you{" "}
            <span className="bg-gradient-to-r from-primary via-purple-500 to-primary bg-clip-text text-transparent">
              power up
            </span>{" "}
            your decisions
          </h1>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Transform your data into actionable insights with our powerful analytics platform. 
          Built for modern teams who demand excellence.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button size="lg" variant="outline" className="gap-2 px-6 h-12 border-border bg-card hover:bg-accent">
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button size="lg" className="px-6 h-12">
            Book a Demo
          </Button>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="w-full h-px bg-border mb-10"
        />

        {/* Trust Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-6">
            Trusted by leading companies worldwide
          </p>
          <div className="flex items-center justify-center gap-8 md:gap-12 flex-wrap">
            {trustedLogos.map((logo, index) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {typeof logo.icon === "string" ? (
                  <span className="text-xl font-bold">{logo.icon}</span>
                ) : (
                  <logo.icon className="w-5 h-5" />
                )}
                <span className="font-medium">{logo.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroGradientText;

export const HeroGradientTextCode = `import { motion } from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const HeroGradientText = () => (
  <section className="w-full py-32 bg-background relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
    
    <div className="relative max-w-5xl mx-auto px-6 text-center">
      <Badge variant="outline" className="mb-8 px-4 py-1.5">
        New: Analytics Dashboard Released →
      </Badge>
      
      <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-8">
        Analytics that help you{" "}
        <span className="bg-gradient-to-r from-primary via-purple-500 to-primary bg-clip-text text-transparent">
          power up
        </span>{" "}
        your decisions
      </h1>
      
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
        Transform your data into actionable insights.
      </p>
      
      <div className="flex justify-center gap-4 mb-16">
        <Button size="lg" variant="outline">Start Free Trial <ArrowRight /></Button>
        <Button size="lg">Book a Demo</Button>
      </div>
      
      <p className="text-sm text-muted-foreground mb-6">Trusted by leading companies</p>
      <div className="flex justify-center gap-12">
        {/* Logo components */}
      </div>
    </div>
  </section>
);`;
