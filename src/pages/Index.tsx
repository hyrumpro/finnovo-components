import { motion } from "framer-motion";
import { 
  Sparkles, 
  ArrowRight, 
  Star, 
  Github, 
  Zap, 
  Layers, 
  Palette, 
  Check,
  Heart,
  Copy,
  Boxes,
  Wand2,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const features = [
  { icon: Layers, title: "120+ Components", description: "Premium blocks ready to use", color: "from-violet-500 to-purple-600" },
  { icon: Palette, title: "Light & Dark", description: "Seamless theme support", color: "from-pink-500 to-rose-600" },
  { icon: Copy, title: "One-Click Copy", description: "Instant code copying", color: "from-cyan-500 to-blue-600" },
  { icon: Zap, title: "Framer Motion", description: "Polished animations", color: "from-amber-500 to-orange-600" },
];

const categories = [
  { name: "Login", count: 8, icon: "🔐" },
  { name: "Features", count: 12, icon: "✨" },
  { name: "Heroes", count: 8, icon: "🚀" },
  { name: "Pricing", count: 12, icon: "💰" },
  { name: "Testimonials", count: 10, icon: "💬" },
  { name: "CTA", count: 10, badge: "New", icon: "🎯" },
  { name: "Contact", count: 7, icon: "📧" },
  { name: "FAQs", count: 8, icon: "❓" },
  { name: "Footers", count: 9, icon: "📄" },
  { name: "Miscellaneous", count: 24, badge: "Hot", icon: "🎨" },
];

const stats = [
  { value: "120+", label: "Components" },
  { value: "10", label: "Categories" },
  { value: "100%", label: "Free" },
  { value: "MIT", label: "License" },
];

const Index = () => {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Animated mesh gradient background - Fixed position */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            x: [0, 100, 50, 0], 
            y: [0, 50, 100, 0],
            scale: [1, 1.2, 1.1, 1],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-gradient-to-br from-primary/30 via-violet-500/20 to-fuchsia-500/10 rounded-full blur-[120px]"
        />
        
        <motion.div
          animate={{ 
            x: [0, -80, -40, 0], 
            y: [0, -60, 30, 0],
            scale: [1.1, 1, 1.2, 1.1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-indigo-500/10 rounded-full blur-[100px]"
        />
        
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1.1, 1], 
            opacity: [0.15, 0.25, 0.2, 0.15],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-gradient-to-br from-rose-500/15 via-orange-500/10 to-amber-500/5 rounded-full blur-[100px]"
        />

        {/* Subtle grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-20 w-full py-4 px-6 backdrop-blur-sm border-b border-border/30"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-orange-400 rounded-xl blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-foreground leading-none">Finnovo Components</span>
              <span className="text-[10px] text-muted-foreground">by Hyrum David</span>
            </div>
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-3">
            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-2 text-sm hidden md:inline-flex" 
              asChild
            >
              <Link to="/docs">
                <BookOpen className="w-4 h-4" />
                Docs
              </Link>
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-2 text-sm hidden sm:inline-flex" 
              asChild
            >
              <a href="https://github.com/hyrumpro/finnovo-components" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="gap-2 text-sm border-pink-500/30 text-pink-400 hover:bg-pink-500/10 hover:text-pink-300 hover:border-pink-500/50" 
              asChild
            >
              <a href="https://ko-fi.com/hyrumdavid" target="_blank" rel="noopener noreferrer">
                <Heart className="w-4 h-4" fill="currentColor" />
                <span className="hidden sm:inline">Support</span>
              </a>
            </Button>
            <Button size="sm" className="gap-2 shadow-lg shadow-primary/20" asChild>
              <Link to="/components">
                Components
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 md:py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="gap-2 px-4 py-2 mb-8 text-sm border-primary/30 bg-primary/5 backdrop-blur-sm">
              <Wand2 className="w-4 h-4 text-primary" />
              <span>Free & Open Source UI Library</span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-[1.1] tracking-tight"
          >
            Ship faster with{" "}
            <br className="hidden sm:block" />
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-violet-500 to-fuchsia-500">
                beautiful components
              </span>
              <motion.span 
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-violet-500 to-fuchsia-500 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Premium React components crafted with{" "}
            <span className="text-foreground font-medium">Tailwind CSS</span>,{" "}
            <span className="text-foreground font-medium">Framer Motion</span>, and{" "}
            <span className="text-foreground font-medium">shadcn/ui</span>.{" "}
            Copy, paste, and ship — completely free.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex items-center justify-center gap-6 sm:gap-10 mb-10"
          >
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTAs - Fixed button layout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button 
              size="lg" 
              className="h-12 px-6 text-base shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:scale-105 group"
              asChild
            >
              <Link to="/components" className="flex items-center gap-3">
                <Boxes className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Explore Components</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="h-12 px-6 text-base hover:bg-muted/50" 
              asChild
            >
              <a href="https://github.com/hyrumpro/finnovo-components" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                <Github className="w-5 h-5" />
                <span>Star on GitHub</span>
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              </a>
            </Button>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-16"
          >
            <p className="text-sm text-muted-foreground mb-4">Browse by category</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((category, i) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.03 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <Link 
                    to="/components"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm bg-card/50 backdrop-blur-sm border border-border rounded-full text-muted-foreground hover:text-foreground hover:bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
                  >
                    <span>{category.icon}</span>
                    {category.name}
                    <span className="text-xs text-muted-foreground/60 tabular-nums">{category.count}</span>
                    {category.badge && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                        category.badge === "New" 
                          ? "bg-primary/20 text-primary" 
                          : "bg-red-500/20 text-red-400"
                      }`}>
                        {category.badge}
                      </span>
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Features grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="relative p-5 rounded-2xl bg-card/40 backdrop-blur-sm border border-border hover:border-primary/30 transition-all group overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-16 flex flex-col items-center gap-4"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-green-500" />
                <span>MIT License</span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/30" />
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-green-500" />
                <span>TypeScript</span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/30" />
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-green-500" />
                <span>Responsive</span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/30" />
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-green-500" />
                <span>Accessible</span>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 px-6 border-t border-border/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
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
            <Link to="/docs" className="hover:text-foreground transition-colors flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Docs
            </Link>
            <a 
              href="https://github.com/hyrumpro/finnovo-components" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors flex items-center gap-1.5"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a 
              href="https://ko-fi.com/hyrumdavid" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors flex items-center gap-1.5"
            >
              <Heart className="w-4 h-4" />
              Ko-fi
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
