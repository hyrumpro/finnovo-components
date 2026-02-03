import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const phrases = [
  "Build amazing products faster",
  "Ship with confidence",
  "Scale without limits",
  "Delight your users",
];

const TypewriterText = () => {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[currentPhrase];
    const speed = isDeleting ? 50 : 100;

    if (!isDeleting && displayedText === phrase) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayedText(
        isDeleting
          ? phrase.substring(0, displayedText.length - 1)
          : phrase.substring(0, displayedText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayedText, currentPhrase, isDeleting]);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Typewriter Effect</h2>
        <p className="text-muted-foreground">Dynamic text animation with cursor</p>
      </div>

      {/* Main typewriter */}
      <div className="min-h-[80px] flex items-center justify-center">
        <h3 className="text-3xl md:text-4xl font-bold text-foreground">
          {displayedText}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block w-[3px] h-8 md:h-10 bg-primary ml-1 align-middle"
          />
        </h3>
      </div>

      {/* Variant styles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        {/* Gradient text */}
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-sm text-muted-foreground mb-2">Gradient Style</p>
          <div className="text-xl font-bold bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {displayedText}
            <span className="inline-block w-[2px] h-6 bg-pink-500 ml-1 align-middle animate-pulse" />
          </div>
        </div>

        {/* Code style */}
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-sm text-muted-foreground mb-2">Code Style</p>
          <div className="font-mono text-lg text-primary bg-primary/10 px-3 py-2 rounded-lg">
            <span className="text-muted-foreground">{">"}</span> {displayedText}
            <span className="inline-block w-2 h-5 bg-primary ml-1 align-middle animate-pulse" />
          </div>
        </div>

        {/* Terminal style */}
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-sm text-muted-foreground mb-2">Terminal Style</p>
          <div className="bg-zinc-900 rounded-lg p-4 font-mono text-sm">
            <span className="text-emerald-400">$</span>{" "}
            <span className="text-zinc-100">{displayedText}</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="inline-block w-2 h-4 bg-emerald-400 ml-1 align-middle"
            />
          </div>
        </div>

        {/* Highlight style */}
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-sm text-muted-foreground mb-2">Highlight Style</p>
          <div className="text-xl font-medium text-foreground">
            <span className="bg-primary/20 px-1">{displayedText}</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="inline-block w-[2px] h-6 bg-foreground ml-0.5 align-middle"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const TypewriterTextCode = `import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const phrases = ["Build faster", "Ship confidently", "Scale easily"];

const TypewriterText = () => {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[currentPhrase];
    const speed = isDeleting ? 50 : 100;

    if (!isDeleting && displayedText === phrase) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayedText(
        isDeleting
          ? phrase.substring(0, displayedText.length - 1)
          : phrase.substring(0, displayedText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayedText, currentPhrase, isDeleting]);

  return (
    <h3 className="text-4xl font-bold">
      {displayedText}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-[3px] h-10 bg-primary ml-1"
      />
    </h3>
  );
};`;

export default TypewriterText;
