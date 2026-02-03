import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What makes your product different?",
    answer: "We focus on simplicity and performance. Our product is designed to be intuitive while offering powerful features that scale with your needs.",
  },
  {
    question: "How long does setup take?",
    answer: "Most users are up and running in under 5 minutes. Our guided onboarding walks you through each step.",
  },
  {
    question: "Do you offer custom solutions?",
    answer: "Yes, we work with enterprise clients to create tailored solutions. Contact our sales team to discuss your requirements.",
  },
  {
    question: "What's included in the free tier?",
    answer: "The free tier includes up to 3 projects, 1000 API calls per month, and access to our community support forum.",
  },
  {
    question: "How do I migrate from another platform?",
    answer: "We provide migration tools and dedicated support to help you move seamlessly. Most migrations complete within a few hours.",
  },
];

const FaqMinimal = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full max-w-2xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Questions & Answers
        </h2>
        <p className="text-muted-foreground">
          Quick answers to common questions.
        </p>
      </div>

      <div className="divide-y divide-border">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full py-5 flex items-start justify-between text-left group"
            >
              <span className="font-medium text-foreground pr-4 group-hover:text-primary transition-colors text-sm md:text-base">
                {faq.question}
              </span>
              <div className="flex-shrink-0 w-6 h-6 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors">
                {openIndex === index ? (
                  <Minus className="w-3 h-3" />
                ) : (
                  <Plus className="w-3 h-3" />
                )}
              </div>
            </button>
            <motion.div
              initial={false}
              animate={{
                height: openIndex === index ? "auto" : 0,
                opacity: openIndex === index ? 1 : 0,
              }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <p className="pb-5 text-sm text-muted-foreground leading-relaxed">
                {faq.answer}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FaqMinimal;

export const FaqMinimalCode = `import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  { question: "What makes your product different?", answer: "We focus on simplicity..." },
  // ... more faqs
];

const FaqMinimal = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border">
      {faqs.map((faq, index) => (
        <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full py-5 flex items-start justify-between group"
          >
            <span className="font-medium group-hover:text-primary">{faq.question}</span>
            <div className="w-6 h-6 rounded-full border flex items-center justify-center">
              {openIndex === index ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
            </div>
          </button>
          <motion.div animate={{ height: openIndex === index ? "auto" : 0, opacity: openIndex === index ? 1 : 0 }}>
            <p className="pb-5 text-muted-foreground">{faq.answer}</p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};`;
