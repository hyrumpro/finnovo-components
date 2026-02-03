import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "Is there a mobile app?",
    answer: "Yes! Our mobile apps are available for both iOS and Android. Download from the App Store or Google Play.",
  },
  {
    question: "Can I use it offline?",
    answer: "Limited offline functionality is available. Your data syncs automatically when you're back online.",
  },
  {
    question: "How often do you release updates?",
    answer: "We release updates weekly with bug fixes and monthly feature releases. All updates are automatic.",
  },
  {
    question: "Do you have an API?",
    answer: "Yes, we offer a comprehensive REST API and webhooks. Documentation and SDKs are available for popular languages.",
  },
  {
    question: "What browsers are supported?",
    answer: "We support all modern browsers including Chrome, Firefox, Safari, and Edge. IE11 is not supported.",
  },
  {
    question: "Is there a desktop app?",
    answer: "Yes! Desktop apps are available for Windows, macOS, and Linux with native notifications and shortcuts.",
  },
];

const FaqBubbles = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="w-6 h-6 text-primary" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Common Questions
        </h2>
        <p className="text-muted-foreground">
          Here's what people usually ask us.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.08 }}
            className={`flex ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
          >
            <div
              className={`max-w-lg p-4 rounded-2xl ${
                index % 2 === 0
                  ? "bg-muted rounded-tl-sm"
                  : "bg-primary text-primary-foreground rounded-tr-sm"
              }`}
            >
              <p className={`font-medium text-sm md:text-base mb-2 ${index % 2 === 0 ? "text-foreground" : ""}`}>
                {faq.question}
              </p>
              <p className={`text-sm ${index % 2 === 0 ? "text-muted-foreground" : "text-primary-foreground/80"}`}>
                {faq.answer}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FaqBubbles;

export const FaqBubblesCode = `import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const faqs = [
  { question: "Is there a mobile app?", answer: "Yes! Our mobile apps are available..." },
  // ... more faqs
];

const FaqBubbles = () => (
  <div className="space-y-4">
    {faqs.map((faq, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.08 }}
        className={\`flex \${index % 2 === 0 ? "justify-start" : "justify-end"}\`}
      >
        <div className={\`max-w-lg p-4 rounded-2xl \${
          index % 2 === 0 ? "bg-muted rounded-tl-sm" : "bg-primary text-primary-foreground rounded-tr-sm"
        }\`}>
          <p className="font-medium mb-2">{faq.question}</p>
          <p className="text-sm opacity-80">{faq.answer}</p>
        </div>
      </motion.div>
    ))}
  </div>
);`;
