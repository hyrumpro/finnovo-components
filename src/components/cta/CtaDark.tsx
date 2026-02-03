import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaDark = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-zinc-950 p-8 md:p-12"
      >
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-orange-500/30 rounded-full blur-3xl opacity-20" />
        
        {/* Star decorations */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-8 right-8 text-yellow-500/20"
        >
          <Star className="w-8 h-8" fill="currentColor" />
        </motion.div>
        
        <div className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            New features available
          </motion.div>
          
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            Build something{" "}
            <span className="bg-gradient-to-r from-primary via-orange-400 to-primary bg-clip-text text-transparent">
              extraordinary
            </span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto mb-8 text-sm md:text-base">
            Join the waitlist for early access to our most powerful features yet.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="gap-2 bg-white text-zinc-950 hover:bg-zinc-100">
              Join Waitlist
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white"
            >
              Learn More
            </Button>
          </div>
          
          <p className="text-xs text-zinc-500 mt-6">
            Already 2,500+ people on the waitlist
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default CtaDark;

export const CtaDarkCode = `import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaDark = () => (
  <div className="relative overflow-hidden rounded-3xl bg-zinc-950 p-12">
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl opacity-20" />
    
    <div className="relative z-10 text-center">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 text-sm mb-6">
        <Sparkles className="w-4 h-4 text-primary" /> New features available
      </div>
      
      <h2 className="text-4xl font-bold text-white mb-4">
        Build something <span className="bg-gradient-to-r from-primary via-orange-400 to-primary bg-clip-text text-transparent">extraordinary</span>
      </h2>
      <p className="text-zinc-400 max-w-xl mx-auto mb-8">Join the waitlist for early access.</p>
      
      <div className="flex items-center justify-center gap-4">
        <Button size="lg" className="gap-2 bg-white text-zinc-950 hover:bg-zinc-100">
          Join Waitlist <ArrowRight className="w-4 h-4" />
        </Button>
        <Button size="lg" variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800">
          Learn More
        </Button>
      </div>
    </div>
  </div>
);`;
