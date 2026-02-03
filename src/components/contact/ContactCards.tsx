import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Headphones, BookOpen, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactOptions = [
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with our support team in real-time",
    action: "Start Chat",
    color: "from-violet-500 to-purple-600",
    available: true,
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Get a response within 24 hours",
    action: "Send Email",
    color: "from-blue-500 to-cyan-600",
    available: true,
  },
  {
    icon: Headphones,
    title: "Phone Support",
    description: "Mon-Fri, 9AM - 6PM PST",
    action: "Call Now",
    color: "from-emerald-500 to-green-600",
    available: true,
  },
  {
    icon: BookOpen,
    title: "Help Center",
    description: "Browse FAQs and documentation",
    action: "View Articles",
    color: "from-amber-500 to-orange-600",
    available: true,
  },
];

const ContactCards = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          How can we help?
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Choose the option that works best for you. We're here to help.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contactOptions.map((option, index) => (
          <motion.div
            key={option.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="relative group"
          >
            <div className="relative bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 h-full">
              {/* Gradient overlay on hover */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === index ? 0.05 : 0 }}
                className={`absolute inset-0 bg-gradient-to-br ${option.color} rounded-2xl`}
              />

              <div className="relative">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${option.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <option.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {option.title}
                </h3>
                <p className="text-muted-foreground mb-5">
                  {option.description}
                </p>

                <Button 
                  variant="ghost" 
                  className="group/btn gap-2 px-0 text-primary hover:text-primary hover:bg-transparent"
                >
                  {option.action}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mt-10 text-center"
      >
        <p className="text-muted-foreground mb-4">
          Looking for something specific?
        </p>
        <Button variant="outline" size="lg" className="gap-2">
          View All Resources
          <ExternalLink className="w-4 h-4" />
        </Button>
      </motion.div>
    </div>
  );
};

export default ContactCards;

export const ContactCardsCode = `import { motion } from "framer-motion";
import { Mail, MessageSquare, Headphones, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactOptions = [
  { icon: MessageSquare, title: "Live Chat", description: "Chat in real-time", color: "from-violet-500 to-purple-600" },
  { icon: Mail, title: "Email Us", description: "Response within 24h", color: "from-blue-500 to-cyan-600" },
  { icon: Headphones, title: "Phone Support", description: "Mon-Fri, 9AM-6PM", color: "from-emerald-500 to-green-600" },
  { icon: BookOpen, title: "Help Center", description: "Browse FAQs", color: "from-amber-500 to-orange-600" },
];

const ContactCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {contactOptions.map((option, index) => (
      <motion.div
        key={option.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="bg-card border rounded-2xl p-6 hover:border-primary/50 transition-all"
      >
        <div className={\`w-12 h-12 rounded-xl bg-gradient-to-br \${option.color} flex items-center justify-center mb-4\`}>
          <option.icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-semibold mb-2">{option.title}</h3>
        <p className="text-muted-foreground mb-5">{option.description}</p>
        <Button variant="ghost" className="gap-2 px-0 text-primary">
          Learn more <ArrowRight className="w-4 h-4" />
        </Button>
      </motion.div>
    ))}
  </div>
);`;