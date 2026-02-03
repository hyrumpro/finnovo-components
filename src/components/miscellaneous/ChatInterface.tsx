import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Paperclip, ArrowRight, Bot, Brain, Zap, Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const models = [
  { id: "claude-4", name: "Claude 4.5 Sonnet", icon: Brain, tag: "Recommended" },
  { id: "gpt-5", name: "GPT-5 Turbo", icon: Sparkles, tag: "Fast" },
  { id: "gemini-3", name: "Gemini 3 Pro", icon: Zap, tag: "New" },
  { id: "llama-4", name: "Llama 4 70B", icon: Bot, tag: null },
];

const ChatInterface = () => {
  const [message, setMessage] = useState("");
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSend = () => {
    if (!message.trim()) return;
    setIsTyping(true);
    setMessage("");
    setTimeout(() => setIsTyping(false), 2000);
  };

  const ModelIcon = selectedModel.icon;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg"
      >
        {/* Header banner */}
        <div className="px-4 py-3 bg-muted/30 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-6 h-6 rounded bg-foreground text-background font-bold text-sm">
              A\
            </div>
            <span className="text-muted-foreground text-sm">is free this weekend!</span>
          </div>
          <button className="text-foreground font-medium text-sm hover:opacity-80 transition-opacity">
            Ship Now!
          </button>
        </div>
        
        {/* Chat area */}
        <div className="p-5">
          {/* Typing indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2 text-muted-foreground mb-4"
              >
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                      className="w-2 h-2 rounded-full bg-primary"
                    />
                  ))}
                </div>
                <span className="text-sm">AI is thinking...</span>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Text input area */}
          <div className="mb-4">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="What can I do for you?"
              rows={1}
              className="w-full bg-transparent text-foreground text-lg placeholder:text-muted-foreground/60 focus:outline-none resize-none overflow-hidden min-h-[40px] max-h-[200px] leading-relaxed"
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = Math.min(target.scrollHeight, 200) + 'px';
              }}
            />
          </div>

          {/* Controls row */}
          <div className="flex items-center gap-3">
            {/* Model selector dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2.5 bg-secondary hover:bg-secondary/80 rounded-xl transition-colors"
              >
                <div className="flex items-center justify-center w-5 h-5 rounded bg-foreground text-background font-bold text-xs">
                  A\
                </div>
                <span className="text-sm font-medium text-foreground">
                  {selectedModel.name}
                </span>
                <ChevronDown className={cn(
                  "w-4 h-4 text-muted-foreground transition-transform duration-200",
                  isDropdownOpen && "rotate-180"
                )} />
              </button>
              
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-full left-0 mb-2 w-72 bg-popover border border-border rounded-xl shadow-2xl z-50 overflow-hidden"
                  >
                    <div className="p-2">
                      <p className="text-xs text-muted-foreground px-3 py-2 font-medium uppercase tracking-wide">Select Model</p>
                      {models.map((model) => {
                        const Icon = model.icon;
                        return (
                          <button
                            key={model.id}
                            onClick={() => {
                              setSelectedModel(model);
                              setIsDropdownOpen(false);
                            }}
                            className={cn(
                              "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors",
                              selectedModel.id === model.id
                                ? "bg-primary/10 text-primary"
                                : "hover:bg-muted text-foreground"
                            )}
                          >
                            <div className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center",
                              selectedModel.id === model.id ? "bg-primary/20" : "bg-muted"
                            )}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 text-left">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">{model.name}</span>
                                {model.tag && (
                                  <span className={cn(
                                    "text-[10px] px-2 py-0.5 rounded-full font-medium",
                                    selectedModel.id === model.id 
                                      ? "bg-primary/20 text-primary"
                                      : "bg-muted text-muted-foreground"
                                  )}>
                                    {model.tag}
                                  </span>
                                )}
                              </div>
                            </div>
                            {selectedModel.id === model.id && (
                              <Check className="w-4 h-4 text-primary" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="h-6 w-px bg-border" />
            
            {/* Attachment button */}
            <button className="p-2.5 hover:bg-muted rounded-xl transition-colors">
              <Paperclip className="w-5 h-5 text-muted-foreground" />
            </button>
            
            <div className="flex-1" />
            
            {/* Send button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSend}
              disabled={!message.trim()}
              className={cn(
                "p-3 rounded-xl transition-colors",
                message.trim()
                  ? "bg-muted hover:bg-muted/80 text-foreground"
                  : "bg-muted/50 text-muted-foreground"
              )}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ChatInterfaceCode = `import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Paperclip, ArrowRight, Check } from "lucide-react";

const models = [
  { id: "claude-4", name: "Claude 4.5 Sonnet" },
  { id: "gpt-5", name: "GPT-5 Turbo" },
];

const ChatInterface = () => {
  const [message, setMessage] = useState("");
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-card rounded-2xl p-5">
      <textarea 
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="What can I do for you?"
        className="w-full bg-transparent text-lg resize-none"
      />
      
      <div className="flex items-center gap-3 mt-4">
        <div className="relative" ref={dropdownRef}>
          <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2 px-3 py-2.5 bg-secondary rounded-xl">
            <span>{selectedModel.name}</span>
            <ChevronDown className={isOpen ? "rotate-180" : ""} />
          </button>
          
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute bottom-full left-0 mb-2 w-72 bg-popover border rounded-xl shadow-2xl z-50"
              >
                {models.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => { setSelectedModel(model); setIsOpen(false); }}
                    className="w-full flex items-center gap-3 px-3 py-3 hover:bg-muted"
                  >
                    <span>{model.name}</span>
                    {selectedModel.id === model.id && <Check />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <button><Paperclip /></button>
        <div className="flex-1" />
        <button><ArrowRight /></button>
      </div>
    </div>
  );
};`;

export default ChatInterface;