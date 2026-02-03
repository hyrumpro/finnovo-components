import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does the 14-day trial work?",
    answer: "Start with full access to all features. No credit card required. At the end of your trial, choose a plan that fits your needs.",
  },
  {
    question: "What happens after my trial ends?",
    answer: "You'll be prompted to choose a paid plan. If you don't, your account will be downgraded to our free tier with limited features.",
  },
  {
    question: "Can I invite my team during the trial?",
    answer: "Absolutely! Invite unlimited team members during your trial to test collaboration features.",
  },
  {
    question: "Do you offer onboarding assistance?",
    answer: "Yes, all plans include access to our knowledge base. Pro and Enterprise plans include dedicated onboarding calls.",
  },
];

const FaqCTA = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* FAQ Section */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Quick Answers
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border border-border rounded-lg px-4 bg-card"
                >
                  <AccordionTrigger className="hover:no-underline py-3 text-left text-sm">
                    <span className="font-medium text-foreground">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-3 text-sm text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center"
        >
          <div className="w-full p-6 md:p-8 rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3">
              Still have questions?
            </h3>
            <p className="text-white/80 mb-6 text-sm md:text-base">
              Can't find the answer you're looking for? Our friendly team is here to help you 24/7.
            </p>
            <Button
              size="lg"
              className="w-full bg-white text-primary hover:bg-white/90 gap-2"
            >
              Contact Support
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FaqCTA;

export const FaqCTACode = `import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { question: "How does the 14-day trial work?", answer: "Start with full access..." },
  // ... more faqs
];

const FaqCTA = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <div>
      <h2 className="text-3xl font-bold mb-6">Quick Answers</h2>
      <Accordion type="single" collapsible className="space-y-2">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={\`item-\${index}\`} className="border rounded-lg px-4 bg-card">
            <AccordionTrigger className="py-3">{faq.question}</AccordionTrigger>
            <AccordionContent className="pb-3 text-muted-foreground">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
    <div className="flex items-center">
      <div className="w-full p-8 rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-white">
        <Mail className="w-10 h-10 mb-4" />
        <h3 className="text-2xl font-bold mb-3">Still have questions?</h3>
        <p className="text-white/80 mb-6">Our friendly team is here to help.</p>
        <Button className="w-full bg-white text-primary hover:bg-white/90">
          Contact Support <ArrowRight />
        </Button>
      </div>
    </div>
  </div>
);`;
