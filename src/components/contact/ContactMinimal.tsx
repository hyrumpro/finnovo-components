import { useState } from "react";
import { motion } from "framer-motion";
import { Send, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const ContactMinimal = () => {
  const [formData, setFormData] = useState({
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }

    const mailtoLink = `mailto:hello@company.com?subject=New Message&body=${encodeURIComponent(
      `From: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.open(mailtoLink, "_blank");
    toast.success("Opening email client...");
    
    setFormData({ email: "", message: "" });
  };

  return (
    <div className="w-full max-w-xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Say hello
        </h2>
        <p className="text-muted-foreground text-lg">
          Drop us a line and we'll get back to you within 24 hours.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div>
          <Input
            type="email"
            placeholder="Your email address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="h-14 text-lg bg-muted/50 border-0 focus-visible:ring-primary"
          />
        </div>

        <div>
          <Textarea
            placeholder="What's on your mind?"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="min-h-[180px] text-lg bg-muted/50 border-0 focus-visible:ring-primary resize-none"
          />
        </div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button type="submit" size="lg" className="w-full h-14 text-lg gap-3 group">
            Send Message
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        <p className="text-center text-sm text-muted-foreground">
          We respect your privacy. No spam, ever.
        </p>
      </motion.form>
    </div>
  );
};

export default ContactMinimal;

export const ContactMinimalCode = `import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactMinimal = () => {
  return (
    <div className="max-w-xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-4">Say hello</h2>
      <p className="text-muted-foreground text-lg mb-10">
        Drop us a line and we'll get back to you within 24 hours.
      </p>

      <form className="space-y-6">
        <Input
          type="email"
          placeholder="Your email address"
          className="h-14 text-lg bg-muted/50 border-0"
        />

        <Textarea
          placeholder="What's on your mind?"
          className="min-h-[180px] text-lg bg-muted/50 border-0 resize-none"
        />

        <Button type="submit" size="lg" className="w-full h-14 text-lg gap-3 group">
          Send Message
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </form>
    </div>
  );
};`;