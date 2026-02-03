import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const features = [
  {
    number: "01",
    title: "Design",
    description: "Create stunning interfaces with our intuitive design tools and components library.",
  },
  {
    number: "02",
    title: "Develop",
    description: "Build fast with modern frameworks and deploy with a single command.",
  },
  {
    number: "03",
    title: "Deploy",
    description: "Ship to production instantly with zero-downtime deployments worldwide.",
  },
  {
    number: "04",
    title: "Scale",
    description: "Handle millions of requests automatically with our serverless infrastructure.",
  },
];

const FeatureMinimal = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <div className="mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Our Process
        </h2>
        <p className="text-muted-foreground max-w-xl">
          A streamlined approach to building exceptional products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-l border-border">
        {features.map((feature, index) => (
          <motion.div
            key={feature.number}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="group relative p-6 md:p-8 border-b border-r border-border hover:bg-muted/30 transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <span className="text-4xl font-light text-muted-foreground/40">
                {feature.number}
              </span>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
              {feature.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FeatureMinimal;

export const FeatureMinimalCode = `import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const features = [
  { number: "01", title: "Design", description: "Create stunning interfaces..." },
  { number: "02", title: "Develop", description: "Build fast with modern..." },
  { number: "03", title: "Deploy", description: "Ship to production..." },
  { number: "04", title: "Scale", description: "Handle millions of..." },
];

const FeatureMinimal = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-l">
    {features.map((feature, index) => (
      <motion.div
        key={feature.number}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.1 }}
        className="p-8 border-b border-r hover:bg-muted/30 cursor-pointer group"
      >
        <div className="flex justify-between mb-4">
          <span className="text-4xl font-light text-muted-foreground/40">{feature.number}</span>
          <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100" />
        </div>
        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary">{feature.title}</h3>
        <p className="text-sm text-muted-foreground">{feature.description}</p>
      </motion.div>
    ))}
  </div>
);`;
