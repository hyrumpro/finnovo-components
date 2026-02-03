import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "@/components/ui/input";

const allFaqs = [
  { question: "How do I create an account?", answer: "Click the 'Sign Up' button and follow the prompts to create your account in under a minute." },
  { question: "What is your refund policy?", answer: "We offer a full refund within 30 days of purchase if you're not completely satisfied." },
  { question: "How do I upgrade my subscription?", answer: "Go to Settings > Subscription and choose your new plan. Changes take effect immediately." },
  { question: "Can I export my data?", answer: "Yes, you can export all your data in CSV or JSON format from Settings > Data Export." },
  { question: "Do you offer phone support?", answer: "Phone support is available on Business and Enterprise plans during business hours." },
  { question: "How secure is my information?", answer: "We use industry-standard encryption and security practices. All data is encrypted at rest and in transit." },
  { question: "Can I use the API?", answer: "API access is available on Pro plans and above. Check our documentation for integration guides." },
  { question: "What integrations do you support?", answer: "We integrate with Slack, Zapier, Salesforce, HubSpot, and many more. Check our integrations page." },
];

const FaqSearch = () => {
  const [search, setSearch] = useState("");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const filteredFaqs = allFaqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full max-w-3xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          How can we help?
        </h2>
        <p className="text-muted-foreground mb-6">
          Search our knowledge base or browse common questions.
        </p>

        {/* Search Input */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for answers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 h-12 bg-background border-border rounded-full"
          />
        </div>
      </div>

      {/* Results */}
      <div className="space-y-3">
        <AnimatePresence>
          {filteredFaqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, delay: index * 0.03 }}
              className="border border-border rounded-xl bg-card overflow-hidden"
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
              >
                <span className="font-medium text-foreground text-sm md:text-base pr-4">
                  {faq.question}
                </span>
                {expandedIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 text-sm text-muted-foreground">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredFaqs.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No results found for "{search}"
          </div>
        )}
      </div>
    </div>
  );
};

export default FaqSearch;

export const FaqSearchCode = `import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "@/components/ui/input";

const allFaqs = [
  { question: "How do I create an account?", answer: "Click the 'Sign Up' button..." },
  // ... more faqs
];

const FaqSearch = () => {
  const [search, setSearch] = useState("");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const filteredFaqs = allFaqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase()) ||
    faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="relative max-w-md mx-auto mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
        <Input
          placeholder="Search for answers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-12 h-12 rounded-full"
        />
      </div>
      <div className="space-y-3">
        {filteredFaqs.map((faq, index) => (
          <motion.div key={faq.question} className="border rounded-xl bg-card">
            <button
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-4"
            >
              <span>{faq.question}</span>
              {expandedIndex === index ? <ChevronUp /> : <ChevronDown />}
            </button>
            <AnimatePresence>
              {expandedIndex === index && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}>
                  <div className="px-4 pb-4 text-muted-foreground">{faq.answer}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};`;
