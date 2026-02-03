import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaGradient = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 p-8 md:p-12"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-primary-foreground text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Limited Time Offer
          </motion.div>
          
          <h2 className="text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
            Start building for free today
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 text-sm md:text-base">
            No credit card required. Get instant access to all features for 14 days.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="gap-2 shadow-lg">
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button 
              size="lg" 
              variant="ghost" 
              className="text-primary-foreground hover:text-primary-foreground hover:bg-white/10"
            >
              Schedule Demo
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CtaGradient;

export const CtaGradientCode = `import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaGradient = () => (
  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 p-12">
    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
    
    <div className="relative z-10 text-center">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-primary-foreground text-sm mb-6">
        <Sparkles className="w-4 h-4" /> Limited Time Offer
      </div>
      
      <h2 className="text-4xl font-bold text-primary-foreground mb-4">
        Start building for free today
      </h2>
      <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
        No credit card required. Get instant access for 14 days.
      </p>
      
      <div className="flex items-center justify-center gap-4">
        <Button size="lg" variant="secondary" className="gap-2">
          Get Started Free <ArrowRight className="w-4 h-4" />
        </Button>
        <Button size="lg" variant="ghost" className="text-primary-foreground hover:bg-white/10">
          Schedule Demo
        </Button>
      </div>
    </div>
  </div>
);`;
