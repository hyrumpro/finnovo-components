import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaSimple = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-12 md:py-16"
      >
        <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
          Ready to get started?
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-sm md:text-base">
          Join thousands of teams already using our platform to build amazing products.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="gap-2">
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="lg">
            Talk to Sales
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default CtaSimple;

export const CtaSimpleCode = `import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CtaSimple = () => (
  <div className="text-center py-16">
    <h2 className="text-4xl font-bold mb-4">Ready to get started?</h2>
    <p className="text-muted-foreground max-w-xl mx-auto mb-8">
      Join thousands of teams already using our platform.
    </p>
    <div className="flex items-center justify-center gap-4">
      <Button size="lg" className="gap-2">
        Start Free Trial <ArrowRight className="w-4 h-4" />
      </Button>
      <Button variant="outline" size="lg">Talk to Sales</Button>
    </div>
  </div>
);`;
