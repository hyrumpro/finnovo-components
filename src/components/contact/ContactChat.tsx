import { motion } from "framer-motion";
import { MessageSquare, Bot, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ContactChat = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid md:grid-cols-2 gap-8 items-center"
      >
        {/* Left content */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            AI-Powered Support
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Get instant answers with our AI assistant
          </h2>
          <p className="text-muted-foreground mb-6 text-sm md:text-base">
            Our AI can help you with common questions instantly. For complex issues, we'll connect you with a human expert.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button className="gap-2">
              <Bot className="w-4 h-4" />
              Start AI Chat
            </Button>
            <Button variant="outline" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              Talk to Human
            </Button>
          </div>
        </div>

        {/* Right - Chat preview */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-4 border-b border-border flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">AI Assistant</p>
              <p className="text-xs text-green-500">Online</p>
            </div>
          </div>
          
          <div className="p-4 space-y-4 min-h-[200px]">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-muted rounded-2xl rounded-tl-sm p-3 max-w-[80%]">
                <p className="text-sm text-foreground">
                  Hi! 👋 I'm here to help. What can I assist you with today?
                </p>
              </div>
            </div>
            
            <div className="flex gap-3 justify-end">
              <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm p-3 max-w-[80%]">
                <p className="text-sm">
                  I need help with pricing options
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-muted rounded-2xl rounded-tl-sm p-3 max-w-[80%]">
                <p className="text-sm text-foreground">
                  Great question! We offer three plans: Starter, Pro, and Enterprise...
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input placeholder="Type your message..." className="flex-1" />
              <Button size="icon">
                <MessageSquare className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactChat;

export const ContactChatCode = `import { MessageSquare, Bot, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const ContactChat = () => (
  <div className="grid md:grid-cols-2 gap-8 items-center">
    <div>
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm mb-4">
        <Sparkles className="w-4 h-4" /> AI-Powered Support
      </div>
      <h2 className="text-3xl font-bold mb-4">Get instant answers with our AI assistant</h2>
      <p className="text-muted-foreground mb-6">Our AI can help you with common questions instantly.</p>
      
      <div className="flex gap-3">
        <Button className="gap-2"><Bot className="w-4 h-4" /> Start AI Chat</Button>
        <Button variant="outline" className="gap-2"><MessageSquare className="w-4 h-4" /> Talk to Human</Button>
      </div>
    </div>

    <div className="bg-card rounded-2xl border overflow-hidden">
      {/* Chat header */}
      <div className="p-4 border-b flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-medium">AI Assistant</p>
          <p className="text-xs text-green-500">Online</p>
        </div>
      </div>
      
      {/* Messages */}
      <div className="p-4 space-y-4 min-h-[200px]">
        {/* Chat bubbles */}
      </div>
      
      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input placeholder="Type your message..." />
          <Button size="icon"><MessageSquare className="w-4 h-4" /></Button>
        </div>
      </div>
    </div>
  </div>
);`;
