import { Heart, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const KofiButton = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Support Button Variants
        </h3>
        <p className="text-sm text-muted-foreground">
          Beautiful Ko-fi and support buttons for your projects
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {/* Primary Ko-fi Button */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            asChild
            className="gap-2 bg-[#FF5E5B] hover:bg-[#FF5E5B]/90 text-white font-medium shadow-lg shadow-[#FF5E5B]/25"
          >
            <a
              href="https://ko-fi.com/hyrumdavid"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Coffee className="w-4 h-4" />
              Buy me a Coffee
            </a>
          </Button>
        </motion.div>

        {/* Heart Variant */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            asChild
            variant="outline"
            className="gap-2 border-pink-500/50 text-pink-500 hover:bg-pink-500/10 hover:text-pink-400"
          >
            <a
              href="https://ko-fi.com/hyrumdavid"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Heart className="w-4 h-4 fill-current" />
              Support
            </a>
          </Button>
        </motion.div>

        {/* Minimal Variant */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button asChild variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
            <a
              href="https://ko-fi.com/hyrumdavid"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Coffee className="w-4 h-4" />
              Donate
            </a>
          </Button>
        </motion.div>

        {/* Gradient Variant */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            asChild
            className="gap-2 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-medium shadow-lg"
          >
            <a
              href="https://ko-fi.com/hyrumdavid"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Heart className="w-4 h-4" />
              Support the Creator
            </a>
          </Button>
        </motion.div>
      </div>

      {/* Floating Support Bar */}
      <div className="mt-12">
        <p className="text-center text-xs text-muted-foreground mb-4">
          Floating Support Bar (fixed position in real use)
        </p>
        <div className="bg-card/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl mx-auto">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="hidden sm:flex w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 items-center justify-center">
              <Coffee className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">
                Enjoying these free components?
              </p>
              <p className="text-xs text-muted-foreground">
                Your support helps keep this project alive!
              </p>
            </div>
          </div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              asChild
              size="sm" 
              className="gap-1.5 bg-[#FF5E5B] hover:bg-[#FF5E5B]/90"
            >
              <a
                href="https://ko-fi.com/hyrumdavid"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Heart className="w-3.5 h-3.5" />
                Support on Ko-fi
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default KofiButton;

export const KofiButtonCode = `import { Heart, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const KofiButton = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {/* Primary Ko-fi Button */}
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          asChild
          className="gap-2 bg-[#FF5E5B] hover:bg-[#FF5E5B]/90 text-white"
        >
          <a href="https://ko-fi.com/YOUR_USERNAME" target="_blank" rel="noopener noreferrer">
            <Coffee className="w-4 h-4" />
            Buy me a Coffee
          </a>
        </Button>
      </motion.div>

      {/* Heart Variant */}
      <Button
        asChild
        variant="outline"
        className="gap-2 border-pink-500/50 text-pink-500 hover:bg-pink-500/10"
      >
        <a href="https://ko-fi.com/YOUR_USERNAME" target="_blank" rel="noopener noreferrer">
          <Heart className="w-4 h-4 fill-current" />
          Support
        </a>
      </Button>

      {/* Gradient Variant */}
      <Button
        asChild
        className="gap-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white"
      >
        <a href="https://ko-fi.com/YOUR_USERNAME" target="_blank" rel="noopener noreferrer">
          <Heart className="w-4 h-4" />
          Support the Creator
        </a>
      </Button>
    </div>
  );
};`;
