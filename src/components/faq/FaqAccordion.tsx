import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is the first new placeholder question?",
    answer: "This is the answer to the first new placeholder question. It provides some detail related to the question asked in this accordion item.",
  },
  {
    question: "Can you provide a second example question?",
    answer: "Absolutely! This answer demonstrates how the accordion expands smoothly to reveal helpful information for the user.",
  },
  {
    question: "How about a third question for variety?",
    answer: "Here's the third answer. Our FAQ section is designed to address all common questions users might have about our product.",
  },
  {
    question: "Is there a limit to the number of items?",
    answer: "No limit! You can add as many FAQ items as needed. The accordion handles any number of questions gracefully.",
  },
  {
    question: "What if my answer is very long?",
    answer: "Long answers are perfectly fine. The accordion will expand to accommodate all your content, maintaining readability and clean design.",
  },
];

const FaqAccordion = () => {
  return (
    <div className="w-full max-w-3xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          FAQs.
        </h2>
        <p className="text-muted-foreground">
          The most common questions we get asked.
        </p>
      </div>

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
              className="border border-border rounded-lg px-4 bg-card data-[state=open]:bg-muted/30 transition-colors"
            >
              <AccordionTrigger className="hover:no-underline py-4 text-left">
                <span className="text-primary font-medium text-sm md:text-base">
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-muted-foreground text-sm">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </div>
  );
};

export default FaqAccordion;

export const FaqAccordionCode = `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { question: "What is the first question?", answer: "This is the answer..." },
  { question: "Can you provide another?", answer: "Absolutely! This demonstrates..." },
  // ... more faqs
];

const FaqAccordion = () => (
  <div className="max-w-3xl mx-auto">
    <div className="text-center mb-10">
      <h2 className="text-3xl font-bold mb-3">FAQs.</h2>
      <p className="text-muted-foreground">The most common questions we get asked.</p>
    </div>

    <Accordion type="single" collapsible className="space-y-3">
      {faqs.map((faq, index) => (
        <AccordionItem key={index} value={\`item-\${index}\`} className="border rounded-lg px-4 bg-card">
          <AccordionTrigger className="hover:no-underline py-4">
            <span className="text-primary font-medium">{faq.question}</span>
          </AccordionTrigger>
          <AccordionContent className="pb-4 text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </div>
);`;
