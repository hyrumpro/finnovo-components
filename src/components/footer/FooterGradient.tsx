import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const footerLinks = [
  { title: "Product", links: ["Features", "Pricing", "API", "Integrations"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { title: "Support", links: ["Help Center", "Docs", "Status", "Community"] },
];

const FooterGradient = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12 pb-12 border-b border-border/50"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Stay in the loop
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Get the latest updates, tips, and exclusive content delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Input
                type="email"
                placeholder="you@example.com"
                className="pr-10 bg-background/80 backdrop-blur-sm"
              />
              <Send className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
            <Button className="gap-2 shadow-lg shadow-primary/25">
              Subscribe
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg shadow-primary/25">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">Acme</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Making the web a better place, one component at a time.
            </p>
          </motion.div>

          {/* Link Columns */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * (index + 2) }}
            >
              <h4 className="font-semibold text-foreground mb-4 text-sm">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50"
        >
          <p className="text-sm text-muted-foreground">
            © {currentYear} Acme Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Terms", "Privacy", "Cookies"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterGradient;

export const FooterGradientCode = `import { Sparkles, ArrowRight, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const footerLinks = [
  { title: "Product", links: ["Features", "Pricing", "API", "Integrations"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { title: "Support", links: ["Help Center", "Docs", "Status", "Community"] },
];

const FooterGradient = () => (
  <footer className="w-full relative overflow-hidden">
    {/* Gradient Background */}
    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background" />
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

    <div className="relative max-w-6xl mx-auto px-6 py-16">
      {/* Newsletter */}
      <div className="text-center mb-12 pb-12 border-b border-border/50">
        <h3 className="text-2xl font-bold mb-3">Stay in the loop</h3>
        <p className="text-muted-foreground mb-6">Get the latest updates delivered to your inbox.</p>
        <div className="flex gap-3 max-w-md mx-auto">
          <Input type="email" placeholder="you@example.com" className="flex-1" />
          <Button className="gap-2">Subscribe <ArrowRight className="w-4 h-4" /></Button>
        </div>
      </div>

      {/* Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg">Acme</span>
          </div>
          <p className="text-sm text-muted-foreground">Making the web better.</p>
        </div>
        {footerLinks.map((section) => (
          <div key={section.title}>
            <h4 className="font-semibold mb-4">{section.title}</h4>
            <ul className="space-y-2.5">
              {section.links.map((link) => (
                <li key={link}><a href="#" className="text-sm text-muted-foreground hover:text-foreground">{link}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </footer>
);`;
