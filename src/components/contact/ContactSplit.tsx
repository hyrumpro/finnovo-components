import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, User, MessageSquare, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@company.com", href: "mailto:hello@company.com" },
  { icon: Phone, label: "Phone", value: "+1 (555) 123-4567", href: "tel:+15551234567" },
  { icon: MapPin, label: "Address", value: "123 Innovation Way, San Francisco, CA 94102", href: "#" },
  { icon: Clock, label: "Hours", value: "Mon - Fri: 9AM - 6PM PST", href: "#" },
];

const ContactSplit = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    const mailtoLink = `mailto:hello@company.com?subject=${encodeURIComponent(
      formData.subject || `Contact from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.open(mailtoLink, "_blank");
    toast.success("Opening your email client...");
    
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left side - Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-4"
            >
              Get in Touch
            </motion.span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
              Let's start a<br />
              <span className="text-primary">conversation</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Have a question or want to work together? We'd love to hear from you.
            </p>
          </div>

          <div className="space-y-4">
            {contactInfo.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-0.5">{item.label}</p>
                  <p className="text-foreground font-medium">{item.value}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right side - Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-5 bg-card border border-border rounded-2xl p-6 md:p-8 shadow-lg"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="split-name" className="text-foreground">
                  Name <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="split-name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="pl-10 bg-background"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="split-email" className="text-foreground">
                  Email <span className="text-destructive">*</span>
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="split-email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10 bg-background"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="split-subject" className="text-foreground">
                Subject
              </Label>
              <Input
                id="split-subject"
                placeholder="What's this about?"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="split-message" className="text-foreground">
                Message <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Textarea
                  id="split-message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="pl-10 min-h-[140px] bg-background resize-none"
                />
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full gap-2">
              <Send className="w-4 h-4" />
              Send Message
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactSplit;

export const ContactSplitCode = `import { motion } from "framer-motion";
import { Mail, Send, User, MessageSquare, MapPin, Phone } from "lucide-react";

const ContactSplit = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Left side - Info */}
      <div className="space-y-8">
        <div>
          <h2 className="text-4xl font-bold mb-4">
            Let's start a <span className="text-primary">conversation</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Have a question? We'd love to hear from you.
          </p>
        </div>

        <div className="space-y-4">
          {contactInfo.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              whileHover={{ x: 5 }}
              className="flex items-start gap-4 p-4 rounded-xl bg-muted/50"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="font-medium">{item.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Right side - Form */}
      <form className="space-y-5 bg-card border rounded-2xl p-8">
        {/* Form fields */}
        <Button type="submit" className="w-full">Send Message</Button>
      </form>
    </div>
  );
};`;