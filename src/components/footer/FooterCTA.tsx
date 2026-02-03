import { motion } from "framer-motion";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const FooterCTA = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-card">
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-t border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col lg:flex-row items-center justify-between gap-6"
          >
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                Ready to get started?
              </h3>
              <p className="text-muted-foreground">
                Join thousands of teams already using our platform.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="pl-10 w-full sm:w-64 bg-background"
                />
              </div>
              <Button className="gap-2">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">Acme</span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {["Features", "Pricing", "Blog", "Docs", "Support"].map((link) => (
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

export default FooterCTA;

export const FooterCTACode = `import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const FooterCTA = () => (
  <footer className="w-full bg-card">
    {/* CTA Section */}
    <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-t border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">Ready to get started?</h3>
            <p className="text-muted-foreground">Join thousands already using our platform.</p>
          </div>
          <div className="flex gap-3">
            <Input type="email" placeholder="Enter your email" className="w-64" />
            <Button className="gap-2">
              Get Started <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>

    {/* Footer Links */}
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <span className="font-semibold">Acme</span>
        </div>
        <nav className="flex gap-6">
          {["Features", "Pricing", "Blog", "Docs"].map((link) => (
            <a key={link} href="#" className="text-sm text-muted-foreground hover:text-foreground">
              {link}
            </a>
          ))}
        </nav>
      </div>
    </div>
  </footer>
);`;
