import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CtaNewsletter = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-muted/50 rounded-2xl p-8 md:p-12"
      >
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
              Subscribe to our newsletter
            </h2>
            <p className="text-muted-foreground text-sm">
              Get the latest updates, tips, and insights delivered to your inbox weekly.
            </p>
          </div>
          
          <div className="w-full md:w-auto">
            <form className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="min-w-[280px] h-11 bg-background"
              />
              <Button size="lg" className="gap-2 h-11">
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
            <p className="text-xs text-muted-foreground mt-3 text-center md:text-left">
              No spam. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CtaNewsletter;

export const CtaNewsletterCode = `import { Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CtaNewsletter = () => (
  <div className="bg-muted/50 rounded-2xl p-12">
    <div className="flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
          <Mail className="w-6 h-6 text-primary" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Subscribe to our newsletter</h2>
        <p className="text-muted-foreground text-sm">Get updates delivered weekly.</p>
      </div>
      
      <form className="flex gap-3">
        <Input type="email" placeholder="Enter your email" className="min-w-[280px]" />
        <Button size="lg" className="gap-2">Subscribe <ArrowRight className="w-4 h-4" /></Button>
      </form>
    </div>
  </div>
);`;
