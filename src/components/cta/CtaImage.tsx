import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaImage = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid md:grid-cols-2 gap-8 items-center"
      >
        {/* Image/Video placeholder */}
        <div className="relative group">
          <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/20 via-muted to-primary/10 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-2xl shadow-primary/30 group-hover:shadow-primary/50 transition-shadow"
              >
                <Play className="w-6 h-6 text-primary-foreground ml-1" fill="currentColor" />
              </motion.button>
            </div>
            {/* Decorative elements */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
              <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-white/60 rounded-full" />
              </div>
              <span className="text-xs text-white/60 font-medium">2:34</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="text-center md:text-left">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            Watch Demo
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            See how it works in 2 minutes
          </h2>
          <p className="text-muted-foreground mb-6 text-sm md:text-base">
            Watch our quick demo to see how our platform can help you build faster and ship with confidence.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <Button size="lg" className="gap-2">
              Start Free Trial
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="lg" className="gap-2">
              <Play className="w-4 h-4" />
              Watch Full Video
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CtaImage;

export const CtaImageCode = `import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaImage = () => (
  <div className="grid md:grid-cols-2 gap-8 items-center">
    <div className="relative group">
      <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/20 via-muted to-primary/10 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-2xl">
            <Play className="w-6 h-6 text-primary-foreground ml-1" fill="currentColor" />
          </button>
        </div>
      </div>
    </div>

    <div>
      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4 inline-block">
        Watch Demo
      </span>
      <h2 className="text-3xl font-bold mb-4">See how it works in 2 minutes</h2>
      <p className="text-muted-foreground mb-6">Watch our quick demo to see how our platform can help.</p>
      <div className="flex items-center gap-4">
        <Button size="lg" className="gap-2">Start Free Trial <ArrowRight className="w-4 h-4" /></Button>
        <Button variant="ghost" size="lg" className="gap-2"><Play className="w-4 h-4" /> Watch Full Video</Button>
      </div>
    </div>
  </div>
);`;
