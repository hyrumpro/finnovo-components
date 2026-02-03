import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  "Initializing environment...",
  "Loading dependencies...",
  "Configuring caching strategies...",
  "Running performance tests...",
  "Optimizing bundle size...",
  "Finalizing optimizations...",
  "Build complete!",
];

const TerminalSimulator = () => {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [isRunning, setIsRunning] = useState(true);
  const [currentText, setCurrentText] = useState("");
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  // Typing effect for current line
  useEffect(() => {
    if (!isRunning || currentLineIndex >= steps.length) {
      if (currentLineIndex >= steps.length) {
        setIsRunning(false);
      }
      return;
    }

    const currentStep = steps[currentLineIndex];
    
    if (charIndex < currentStep.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + currentStep[charIndex]);
        setCharIndex(prev => prev + 1);
      }, 30 + Math.random() * 20);
      return () => clearTimeout(timeout);
    } else {
      // Line complete, move to next
      const timeout = setTimeout(() => {
        setVisibleLines(prev => [...prev, currentLineIndex]);
        setCurrentText("");
        setCharIndex(0);
        setCurrentLineIndex(prev => prev + 1);
      }, 400);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, currentLineIndex, isRunning]);

  // Restart simulation
  const handleRestart = () => {
    setVisibleLines([]);
    setCurrentText("");
    setCurrentLineIndex(0);
    setCharIndex(0);
    setIsRunning(true);
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card overflow-hidden shadow-lg"
      >
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs text-muted-foreground ml-2 font-mono">terminal</span>
        </div>

        {/* Terminal content */}
        <div className="p-4 min-h-[200px] font-mono text-sm">
          {/* Header with spinner */}
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              animate={isRunning ? { rotate: 360 } : {}}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="flex items-center justify-center"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <motion.circle
                  cx="12" cy="4" r="2"
                  className="fill-destructive"
                  animate={isRunning ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                />
                <motion.circle
                  cx="18" cy="8" r="2"
                  className="fill-yellow-500"
                  animate={isRunning ? { opacity: [0.3, 1, 0.3] } : { opacity: 1 }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                />
                <motion.circle
                  cx="18" cy="16" r="2"
                  className="fill-green-500"
                  animate={isRunning ? { opacity: [0.3, 1, 0.3] } : { opacity: 1 }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                />
                <motion.circle
                  cx="12" cy="20" r="2"
                  className="fill-primary"
                  animate={isRunning ? { opacity: [0.3, 1, 0.3] } : { opacity: 1 }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
                />
                <motion.circle
                  cx="6" cy="16" r="2"
                  className="fill-blue-500"
                  animate={isRunning ? { opacity: [0.3, 1, 0.3] } : { opacity: 1 }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.8 }}
                />
                <motion.circle
                  cx="6" cy="8" r="2"
                  className="fill-purple-500"
                  animate={isRunning ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
                  transition={{ duration: 1, repeat: Infinity, delay: 1 }}
                />
              </svg>
            </motion.div>
            <span className="text-foreground font-medium">
              {isRunning ? "Analyzing results..." : "Complete!"}
            </span>
          </div>

          {/* Completed lines */}
          <div className="space-y-1.5">
            <AnimatePresence>
              {visibleLines.map((lineIndex) => (
                <motion.div
                  key={lineIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-muted-foreground w-4 text-right shrink-0">
                    {lineIndex + 1}
                  </span>
                  <span className={lineIndex === steps.length - 1 ? "text-green-500" : "text-muted-foreground"}>
                    {steps[lineIndex]}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Currently typing line */}
            {isRunning && currentLineIndex < steps.length && (
              <div className="flex items-start gap-3">
                <span className="text-muted-foreground w-4 text-right shrink-0">
                  {currentLineIndex + 1}
                </span>
                <span className="text-foreground">
                  {currentText}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="inline-block w-2 h-4 bg-primary ml-0.5 align-middle"
                  />
                </span>
              </div>
            )}
          </div>

          {/* Restart button */}
          {!isRunning && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={handleRestart}
              className="mt-4 px-3 py-1.5 text-xs rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Run again
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export const TerminalSimulatorCode = `import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  "Initializing environment...",
  "Loading dependencies...",
  "Configuring caching strategies...",
  "Running performance tests...",
  "Optimizing bundle size...",
  "Finalizing optimizations...",
  "Build complete!",
];

const TerminalSimulator = () => {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [isRunning, setIsRunning] = useState(true);
  const [currentText, setCurrentText] = useState("");
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (!isRunning || currentLineIndex >= steps.length) {
      if (currentLineIndex >= steps.length) setIsRunning(false);
      return;
    }

    const currentStep = steps[currentLineIndex];
    
    if (charIndex < currentStep.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + currentStep[charIndex]);
        setCharIndex(prev => prev + 1);
      }, 30 + Math.random() * 20);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setVisibleLines(prev => [...prev, currentLineIndex]);
        setCurrentText("");
        setCharIndex(0);
        setCurrentLineIndex(prev => prev + 1);
      }, 400);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, currentLineIndex, isRunning]);

  const handleRestart = () => {
    setVisibleLines([]);
    setCurrentText("");
    setCurrentLineIndex(0);
    setCharIndex(0);
    setIsRunning(true);
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-card overflow-hidden shadow-lg"
      >
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs text-muted-foreground ml-2 font-mono">terminal</span>
        </div>

        {/* Terminal content */}
        <div className="p-4 min-h-[200px] font-mono text-sm">
          {/* Header with animated spinner */}
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              animate={isRunning ? { rotate: 360 } : {}}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              {/* Animated dots spinner */}
            </motion.div>
            <span className="text-foreground font-medium">
              {isRunning ? "Analyzing results..." : "Complete!"}
            </span>
          </div>

          {/* Lines with typing animation */}
          <div className="space-y-1.5">
            <AnimatePresence>
              {visibleLines.map((lineIndex) => (
                <motion.div
                  key={lineIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-muted-foreground w-4 text-right">
                    {lineIndex + 1}
                  </span>
                  <span className="text-muted-foreground">
                    {steps[lineIndex]}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Currently typing line with cursor */}
            {isRunning && currentLineIndex < steps.length && (
              <div className="flex items-start gap-3">
                <span className="text-muted-foreground w-4 text-right">
                  {currentLineIndex + 1}
                </span>
                <span className="text-foreground">
                  {currentText}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="inline-block w-2 h-4 bg-primary ml-0.5"
                  />
                </span>
              </div>
            )}
          </div>

          {!isRunning && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={handleRestart}
              className="mt-4 px-3 py-1.5 text-xs rounded-md bg-primary text-primary-foreground"
            >
              Run again
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default TerminalSimulator;`;

export default TerminalSimulator;
