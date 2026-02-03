import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaMinimal = () => {
  return (
    <div className="w-full max-w-3xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 border-y border-border"
      >
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-foreground mb-1">
            Ready to dive in?
          </h2>
          <p className="text-sm text-muted-foreground">
            Start your free trial today.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline">Learn More</Button>
          <Button className="gap-2">
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default CtaMinimal;

export const CtaMinimalCode = `import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaMinimal = () => (
  <div className="flex items-center justify-between py-8 border-y border-border">
    <div>
      <h2 className="text-xl font-semibold mb-1">Ready to dive in?</h2>
      <p className="text-sm text-muted-foreground">Start your free trial today.</p>
    </div>
    
    <div className="flex items-center gap-3">
      <Button variant="outline">Learn More</Button>
      <Button className="gap-2">Get Started <ArrowRight className="w-4 h-4" /></Button>
    </div>
  </div>
);`;
