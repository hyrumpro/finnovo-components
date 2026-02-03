import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Account", description: "Create your account" },
  { id: 2, title: "Profile", description: "Complete your profile" },
  { id: 3, title: "Preferences", description: "Set your preferences" },
  { id: 4, title: "Verification", description: "Verify your identity" },
  { id: 5, title: "Complete", description: "All done!" },
];

const ProgressSteps = () => {
  const [currentStep, setCurrentStep] = useState(2);

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Progress Steps</h2>
        <p className="text-muted-foreground">Interactive step progress indicators</p>
      </div>

      {/* Horizontal steps */}
      <div className="bg-card border border-border rounded-2xl p-6 mb-6">
        <h3 className="text-sm font-medium text-muted-foreground mb-6">Horizontal Steps</h3>
        <div className="relative">
          {/* Progress line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-muted" />
          <motion.div
            className="absolute top-5 left-0 h-0.5 bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />

          {/* Steps */}
          <div className="relative flex justify-between">
            {steps.map((step) => (
              <motion.button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className="flex flex-col items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-colors",
                    step.id < currentStep
                      ? "bg-primary text-primary-foreground"
                      : step.id === currentStep
                      ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {step.id < currentStep ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    step.id
                  )}
                </motion.div>
                <span className={cn(
                  "mt-2 text-xs font-medium hidden sm:block",
                  step.id <= currentStep ? "text-foreground" : "text-muted-foreground"
                )}>
                  {step.title}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between mt-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="px-4 py-2 text-sm font-medium text-foreground bg-muted hover:bg-muted/80 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
            disabled={currentStep === steps.length}
            className="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {currentStep === steps.length ? "Finish" : "Next"}
          </motion.button>
        </div>
      </div>

      {/* Vertical steps */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-sm font-medium text-muted-foreground mb-6">Vertical Steps</h3>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4"
            >
              {/* Step indicator */}
              <div className="flex flex-col items-center">
                <motion.div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-colors",
                    step.id < currentStep
                      ? "bg-primary text-primary-foreground"
                      : step.id === currentStep
                      ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {step.id < currentStep ? <Check className="w-5 h-5" /> : step.id}
                </motion.div>
                {index < steps.length - 1 && (
                  <motion.div
                    className={cn(
                      "w-0.5 h-12 mt-2 transition-colors",
                      step.id < currentStep ? "bg-primary" : "bg-muted"
                    )}
                  />
                )}
              </div>

              {/* Step content */}
              <div className="flex-1 pt-2">
                <h4 className={cn(
                  "font-semibold",
                  step.id <= currentStep ? "text-foreground" : "text-muted-foreground"
                )}>
                  {step.title}
                </h4>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ProgressStepsCode = `import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const ProgressSteps = ({ steps, currentStep, setCurrentStep }) => {
  return (
    <div className="flex justify-between relative">
      {/* Progress line */}
      <div className="absolute top-5 left-0 right-0 h-0.5 bg-muted" />
      <motion.div
        className="absolute top-5 left-0 h-0.5 bg-primary"
        animate={{ width: \`\${((currentStep - 1) / (steps.length - 1)) * 100}%\` }}
      />
      
      {steps.map((step) => (
        <button key={step.id} onClick={() => setCurrentStep(step.id)}>
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center",
            step.id <= currentStep ? "bg-primary text-white" : "bg-muted"
          )}>
            {step.id < currentStep ? <Check /> : step.id}
          </div>
        </button>
      ))}
    </div>
  );
};`;

export default ProgressSteps;
