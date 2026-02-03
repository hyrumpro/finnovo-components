import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const FooterSimple = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">Acme</span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6">
            {["Features", "Pricing", "About", "Contact"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © {currentYear} Acme. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSimple;

export const FooterSimpleCode = `import { Sparkles } from "lucide-react";

const FooterSimple = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold">Acme</span>
          </div>

          <nav className="flex items-center gap-6">
            {["Features", "Pricing", "About", "Contact"].map((link) => (
              <a key={link} href="#" className="text-sm text-muted-foreground hover:text-foreground">
                {link}
              </a>
            ))}
          </nav>

          <p className="text-sm text-muted-foreground">
            © {currentYear} Acme. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};`;
