import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Settings, Shield, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const categories = [
  {
    id: "billing",
    label: "Billing",
    icon: CreditCard,
    faqs: [
      { question: "How do I update my payment method?", answer: "Go to Settings > Billing to update your payment details." },
      { question: "Can I get a refund?", answer: "Yes, we offer a 30-day money-back guarantee for all plans." },
      { question: "Do you offer discounts?", answer: "We offer 20% off annual plans and special nonprofit pricing." },
    ],
  },
  {
    id: "account",
    label: "Account",
    icon: Settings,
    faqs: [
      { question: "How do I reset my password?", answer: "Click 'Forgot Password' on the login page to reset via email." },
      { question: "Can I change my email address?", answer: "Yes, update your email in Settings > Profile > Email." },
      { question: "How do I delete my account?", answer: "Contact support or go to Settings > Account > Delete Account." },
    ],
  },
  {
    id: "security",
    label: "Security",
    icon: Shield,
    faqs: [
      { question: "Is my data encrypted?", answer: "Yes, all data is encrypted in transit and at rest using AES-256." },
      { question: "Do you support 2FA?", answer: "Yes, we support authenticator apps and SMS verification." },
      { question: "How do you handle data breaches?", answer: "We have incident response protocols and will notify affected users." },
    ],
  },
  {
    id: "teams",
    label: "Teams",
    icon: Users,
    faqs: [
      { question: "How do I add team members?", answer: "Go to Settings > Team > Invite Members to add new users." },
      { question: "What are the team roles?", answer: "We offer Admin, Editor, and Viewer roles with different permissions." },
      { question: "Can I transfer ownership?", answer: "Yes, Admins can transfer ownership in Settings > Team > Ownership." },
    ],
  },
];

const FaqCategorized = () => {
  const [activeCategory, setActiveCategory] = useState("billing");
  const activeFaqs = categories.find((c) => c.id === activeCategory)?.faqs || [];

  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Help Center
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Browse by category to find answers to your questions.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all",
              activeCategory === category.id
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            )}
          >
            <category.icon className="w-4 h-4" />
            {category.label}
          </button>
        ))}
      </div>

      {/* FAQ Items */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {activeFaqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-xl px-4 bg-card"
              >
                <AccordionTrigger className="hover:no-underline py-4 text-left">
                  <span className="font-medium text-foreground text-sm md:text-base">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-muted-foreground text-sm">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default FaqCategorized;

export const FaqCategorizedCode = `import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Settings, Shield, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const categories = [
  { id: "billing", label: "Billing", icon: CreditCard, faqs: [...] },
  { id: "account", label: "Account", icon: Settings, faqs: [...] },
  // ... more categories
];

const FaqCategorized = () => {
  const [activeCategory, setActiveCategory] = useState("billing");
  const activeFaqs = categories.find((c) => c.id === activeCategory)?.faqs || [];

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-full",
              activeCategory === category.id ? "bg-primary text-primary-foreground" : "bg-muted"
            )}
          >
            <category.icon className="w-4 h-4" /> {category.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={activeCategory} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Accordion type="single" collapsible>
            {activeFaqs.map((faq, index) => (
              <AccordionItem key={index} value={\`item-\${index}\`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};`;
