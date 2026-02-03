import { motion } from "framer-motion";
import { ChevronDown, Layers, Workflow, Shield, Zap } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const features = [
  {
    icon: Layers,
    title: "Modular Architecture",
    description: "Build with flexible, composable components that scale with your needs. Our modular system allows you to mix and match features without complexity.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Workflow,
    title: "Automated Workflows",
    description: "Set up powerful automation rules that handle repetitive tasks. From notifications to data processing, let the system work for you.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II certified with end-to-end encryption, SSO, and advanced access controls. Your data security is our priority.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Zap,
    title: "Edge Performance",
    description: "Globally distributed infrastructure ensures sub-50ms response times. Your users get the fastest experience regardless of location.",
    gradient: "from-orange-500 to-amber-500",
  },
];

const FeatureAccordion = () => {
  return (
    <div className="w-full max-w-3xl mx-auto p-6 md:p-8">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Explore our features
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Click to learn more about what makes us different.
        </p>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <AccordionItem
              value={feature.title}
              className="border border-border rounded-xl px-4 bg-card data-[state=open]:bg-muted/30 transition-colors"
            >
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center flex-shrink-0`}
                  >
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-semibold text-foreground text-left">
                    {feature.title}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 pl-14 text-muted-foreground">
                {feature.description}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </div>
  );
};

export default FeatureAccordion;

export const FeatureAccordionCode = `import { motion } from "framer-motion";
import { Layers, Workflow, Shield, Zap } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const features = [
  { icon: Layers, title: "Modular Architecture", description: "Build with flexible...", gradient: "from-blue-500 to-cyan-500" },
  { icon: Workflow, title: "Automated Workflows", description: "Set up powerful...", gradient: "from-purple-500 to-pink-500" },
  // ... more features
];

const FeatureAccordion = () => (
  <Accordion type="single" collapsible className="space-y-3">
    {features.map((feature, index) => (
      <motion.div
        key={feature.title}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        <AccordionItem value={feature.title} className="border rounded-xl px-4 bg-card">
          <AccordionTrigger className="hover:no-underline py-4">
            <div className="flex items-center gap-4">
              <div className={\`w-10 h-10 rounded-lg bg-gradient-to-br \${feature.gradient} flex items-center justify-center\`}>
                <feature.icon className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold">{feature.title}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pb-4 pl-14 text-muted-foreground">
            {feature.description}
          </AccordionContent>
        </AccordionItem>
      </motion.div>
    ))}
  </Accordion>
);`;
