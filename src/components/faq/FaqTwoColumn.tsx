import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans.",
  },
  {
    question: "Can I upgrade or downgrade my plan?",
    answer: "Yes, you can change your plan at any time. Changes take effect on your next billing cycle. We'll prorate any differences.",
  },
  {
    question: "Do you offer team or enterprise plans?",
    answer: "Absolutely! We have special pricing for teams of 5+ and custom enterprise solutions. Contact our sales team for details.",
  },
  {
    question: "How does the billing cycle work?",
    answer: "We offer monthly and annual billing. Annual plans come with a 20% discount. You can switch between cycles anytime.",
  },
  {
    question: "What happens to my data if I cancel?",
    answer: "Your data is retained for 30 days after cancellation. You can export everything or request permanent deletion.",
  },
];

const FaqTwoColumn = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Left column - Title and CTA */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="sticky top-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Frequently Asked
              <br />
              Questions
            </h2>
            <p className="text-muted-foreground mb-6">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <Button className="gap-2">
              <MessageCircle className="w-4 h-4" />
              Contact Support
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>

        {/* Right column - FAQ items */}
        <div className="lg:col-span-3">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border-b border-border pb-3"
                >
                  <AccordionTrigger className="hover:no-underline py-3 text-left">
                    <span className="font-medium text-foreground text-sm md:text-base">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pb-2">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default FaqTwoColumn;

export const FaqTwoColumnCode = `import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { question: "What payment methods do you accept?", answer: "We accept all major credit cards..." },
  // ... more faqs
];

const FaqTwoColumn = () => (
  <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
    <div className="lg:col-span-2">
      <h2 className="text-3xl font-bold mb-4">Frequently Asked<br />Questions</h2>
      <p className="text-muted-foreground mb-6">Can't find what you're looking for?</p>
      <Button className="gap-2">
        <MessageCircle className="w-4 h-4" /> Contact Support <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
    <div className="lg:col-span-3">
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={\`item-\${index}\`} className="border-b pb-3">
            <AccordionTrigger className="hover:no-underline py-3">
              <span className="font-medium">{faq.question}</span>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </div>
);`;
