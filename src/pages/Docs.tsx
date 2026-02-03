import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  Package, 
  Terminal, 
  Copy, 
  Check, 
  Palette,
  Zap,
  Github,
  Heart,
  ChevronRight,
  FileCode2,
  Layers,
  ExternalLink,
  AlertTriangle,
  Info,
  Atom,
  FileType,
  Paintbrush,
  Wand2,
  Component,
  icons as LucideIcons,
  LucideIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type FrameworkType = "react" | "nextjs";

const getInstallSteps = (framework: FrameworkType) => {
  if (framework === "nextjs") {
    return [
      {
        title: "Create Next.js project (if starting fresh)",
        description: "Skip this step if you already have a Next.js project.",
        code: `npx create-next-app@latest my-app --typescript --tailwind --eslint`,
        language: "bash"
      },
      {
        title: "Install additional dependencies",
        description: "Add Framer Motion and other required packages.",
        code: `npm install framer-motion lucide-react class-variance-authority clsx tailwind-merge`,
        language: "bash"
      },
      {
        title: "Initialize shadcn/ui",
        description: "Set up shadcn/ui for Next.js with the default configuration.",
        code: `npx shadcn@latest init`,
        language: "bash"
      },
      {
        title: "Add required components",
        description: "Install the shadcn/ui components that Finnovo Components uses.",
        code: `npx shadcn@latest add button card input badge tabs accordion`,
        language: "bash"
      },
    ];
  }
  
  return [
    {
      title: "Create React project with Vite (if starting fresh)",
      description: "Skip this step if you already have a React project.",
      code: `npm create vite@latest my-app -- --template react-ts`,
      language: "bash"
    },
    {
      title: "Install Tailwind CSS",
      description: "Set up Tailwind CSS in your Vite project.",
      code: `npm install -D tailwindcss postcss autoprefixer && npx tailwindcss init -p`,
      language: "bash"
    },
    {
      title: "Install additional dependencies",
      description: "Add Framer Motion, icons, and utility libraries.",
      code: `npm install framer-motion lucide-react class-variance-authority clsx tailwind-merge react-router-dom`,
      language: "bash"
    },
    {
      title: "Initialize shadcn/ui",
      description: "Set up shadcn/ui with your preferred style.",
      code: `npx shadcn@latest init`,
      language: "bash"
    },
    {
      title: "Add required components",
      description: "Install the shadcn/ui components that Finnovo Components uses.",
      code: `npx shadcn@latest add button card input badge tabs accordion`,
      language: "bash"
    },
  ];
};

const usageSteps = [
  {
    title: "Browse components",
    description: "Explore 120+ components in the playground, organized by category.",
    link: "/components",
    linkText: "Browse Components"
  },
  {
    title: "Preview in light/dark mode",
    description: "Toggle between themes to see how components look in each mode.",
  },
  {
    title: "Copy the code",
    description: "Click 'Copy Code' to copy the component source to your clipboard.",
  },
  {
    title: "Paste and customize",
    description: "Paste into your project and modify colors, text, and layout as needed.",
  },
];

const techStack: { name: string; description: string; Icon: LucideIcon; color: string }[] = [
  { name: "React 18", description: "Modern React with hooks", Icon: Atom, color: "text-cyan-500" },
  { name: "TypeScript", description: "Type-safe development", Icon: FileType, color: "text-blue-500" },
  { name: "Tailwind CSS", description: "Utility-first styling", Icon: Paintbrush, color: "text-teal-500" },
  { name: "Framer Motion", description: "Smooth animations", Icon: Wand2, color: "text-purple-500" },
  { name: "shadcn/ui", description: "Beautiful primitives", Icon: Component, color: "text-orange-500" },
  { name: "Lucide Icons", description: "Clean icon library", Icon: Sparkles, color: "text-amber-500" },
];

const disclaimers = [
  {
    type: "info",
    title: "Next.js App Router",
    description: "Some components use 'use client' directive. Make sure to add it at the top of your component files when using Next.js App Router."
  },
  {
    type: "warning",
    title: "React Router",
    description: "Components using Link from react-router-dom need to be adapted for Next.js. Replace with next/link for Next.js projects."
  },
  {
    type: "info",
    title: "Styling Customization",
    description: "All components use semantic Tailwind tokens. Customize colors in your tailwind.config.ts and globals.css to match your brand."
  }
];

const CopyButton = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <Button
      variant="ghost"
      size="sm"
      className="h-8 px-2 text-xs gap-1.5 text-muted-foreground hover:text-foreground"
      onClick={handleCopy}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-green-500" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          Copy
        </>
      )}
    </Button>
  );
};

const Docs = () => {
  return (
    <div className="relative min-h-screen bg-background">
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-primary/15 via-violet-500/10 to-transparent rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-[80px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center shadow-lg shadow-primary/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-foreground">Finnovo Components</span>
              <span className="text-[10px] text-muted-foreground">Documentation</span>
            </div>
          </Link>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <a href="https://github.com/hyrumpro/finnovo-components" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" />
              </a>
            </Button>
            <Button size="sm" className="gap-2" asChild>
              <Link to="/components">
                Components
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 gap-2 px-3 py-1.5 border-primary/30 bg-primary/5">
            <BookOpen className="w-3.5 h-3.5 text-primary" />
            Documentation
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Getting Started with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500">
              Finnovo Components
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn how to install dependencies, copy components, and build beautiful interfaces in minutes.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid sm:grid-cols-3 gap-4 mb-16"
        >
          <Link 
            to="/components"
            className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center mb-4">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
              Browse Components
            </h3>
            <p className="text-sm text-muted-foreground">
              Explore 120+ ready-to-use components
            </p>
          </Link>
          
          <a 
            href="https://github.com/hyrumpro/finnovo-components"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center mb-4">
              <Github className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors flex items-center gap-2">
              View Source
              <ExternalLink className="w-3.5 h-3.5" />
            </h3>
            <p className="text-sm text-muted-foreground">
              Star the repo on GitHub
            </p>
          </a>
          
          <a 
            href="https://ko-fi.com/hyrumdavid"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-2xl bg-card border border-border hover:border-pink-500/30 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-white" fill="white" />
            </div>
            <h3 className="font-semibold text-foreground mb-1 group-hover:text-pink-400 transition-colors flex items-center gap-2">
              Support Project
              <ExternalLink className="w-3.5 h-3.5" />
            </h3>
            <p className="text-sm text-muted-foreground">
              Buy me a coffee on Ko-fi
            </p>
          </a>
        </motion.div>

        {/* Disclaimers */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-16"
        >
          <div className="space-y-3">
            {disclaimers.map((disclaimer, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  disclaimer.type === "warning" 
                    ? "bg-amber-500/5 border-amber-500/20" 
                    : "bg-primary/5 border-primary/20"
                }`}
              >
                {disclaimer.type === "warning" ? (
                  <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                ) : (
                  <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="font-medium text-foreground text-sm">{disclaimer.title}</h4>
                  <p className="text-sm text-muted-foreground">{disclaimer.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Installation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Installation</h2>
              <p className="text-sm text-muted-foreground">Set up your project with the required dependencies</p>
            </div>
          </div>

          <Tabs defaultValue="react" className="w-full">
            <TabsList className="mb-6 bg-muted/50">
              <TabsTrigger value="react" className="gap-2">
                <Atom className="w-4 h-4" />
                React + Vite
              </TabsTrigger>
              <TabsTrigger value="nextjs" className="gap-2">
                <FileCode2 className="w-4 h-4" />
                Next.js
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="react" className="space-y-4">
              {getInstallSteps("react").map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="rounded-xl border border-border bg-card overflow-hidden"
                >
                  <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-medium text-foreground">{step.title}</h3>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                    <CopyButton code={step.code} />
                  </div>
                  <div className="px-5 py-4 bg-muted/30">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Terminal className="w-3.5 h-3.5" />
                      {step.language}
                    </div>
                    <code className="text-sm text-primary font-mono break-all">{step.code}</code>
                  </div>
                </motion.div>
              ))}
            </TabsContent>
            
            <TabsContent value="nextjs" className="space-y-4">
              {getInstallSteps("nextjs").map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="rounded-xl border border-border bg-card overflow-hidden"
                >
                  <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-medium text-foreground">{step.title}</h3>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                    <CopyButton code={step.code} />
                  </div>
                  <div className="px-5 py-4 bg-muted/30">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Terminal className="w-3.5 h-3.5" />
                      {step.language}
                    </div>
                    <code className="text-sm text-primary font-mono break-all">{step.code}</code>
                  </div>
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </motion.section>

        {/* How to Use */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <FileCode2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">How to Use</h2>
              <p className="text-sm text-muted-foreground">Simple workflow to use any component</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {usageSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="p-5 rounded-xl border border-border bg-card hover:border-primary/20 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/10 text-violet-400 text-sm font-bold shrink-0">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                    {step.link && (
                      <Button variant="link" size="sm" className="h-auto p-0 text-primary" asChild>
                        <Link to={step.link}>
                          {step.linkText}
                          <ChevronRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Tech Stack */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Tech Stack</h2>
              <p className="text-sm text-muted-foreground">Built with modern technologies</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {techStack.map((tech, index) => {
              const IconComponent = tech.Icon;
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.05 }}
                  className="p-4 rounded-xl border border-border bg-card text-center hover:border-primary/20 transition-colors group"
                >
                  <div className={`w-10 h-10 mx-auto mb-3 rounded-lg bg-muted/50 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <IconComponent className={`w-5 h-5 ${tech.color}`} />
                  </div>
                  <h3 className="font-medium text-foreground text-sm">{tech.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{tech.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Theme Support */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Theme Support</h2>
              <p className="text-sm text-muted-foreground">All components support light and dark modes</p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-muted-foreground mb-4">
              Finnovo Components use semantic Tailwind CSS tokens that automatically adapt to your theme. 
              The preview includes a theme toggle so you can see how each component looks in both modes.
            </p>
            <div className="flex flex-wrap gap-2">
              {["bg-background", "text-foreground", "bg-card", "border-border", "bg-primary", "text-muted-foreground"].map((token) => (
                <code key={token} className="px-2 py-1 rounded-md bg-muted text-xs font-mono text-foreground">
                  {token}
                </code>
              ))}
            </div>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="text-center py-12 rounded-2xl bg-gradient-to-br from-primary/10 via-violet-500/5 to-transparent border border-primary/20"
        >
          <h2 className="text-2xl font-bold text-foreground mb-3">Ready to build?</h2>
          <p className="text-muted-foreground mb-6">
            Start exploring 120+ beautiful components right now.
          </p>
          <Button size="lg" className="gap-2" asChild>
            <Link to="/components">
              Browse Components
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 px-6 border-t border-border/30">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p className="flex items-center gap-1.5">
            Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> by{" "}
            <a 
              href="https://github.com/hyrumpro/finnovo-components"
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground font-medium hover:text-primary transition-colors"
            >
              Hyrum David
            </a>
          </p>
          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <Link to="/components" className="hover:text-foreground transition-colors">
              Components
            </Link>
            <a 
              href="https://github.com/hyrumpro/finnovo-components" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Docs;
