import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactMap = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-border"
      >
        {/* Map placeholder */}
        <div className="relative h-64 md:h-auto bg-gradient-to-br from-primary/10 via-muted to-primary/5">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-3 animate-bounce" />
              <p className="text-sm font-medium text-foreground">San Francisco, CA</p>
              <p className="text-xs text-muted-foreground">123 Innovation Way</p>
            </div>
          </div>
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full" style={{ 
              backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }} />
          </div>
        </div>

        {/* Form */}
        <div className="p-6 md:p-8 bg-card">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
            Get in Touch
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            We'd love to hear from you. Send us a message.
          </p>
          
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="First name" />
              <Input placeholder="Last name" />
            </div>
            <Input type="email" placeholder="Email address" />
            <Textarea placeholder="Your message" rows={4} />
            <Button className="w-full">Send Message</Button>
          </form>

          <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-border">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Mail className="w-3.5 h-3.5" />
              hello@example.com
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Phone className="w-3.5 h-3.5" />
              +1 (555) 123-4567
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactMap;

export const ContactMapCode = `import { MapPin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactMap = () => (
  <div className="grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border">
    <div className="relative h-64 md:h-auto bg-gradient-to-br from-primary/10 via-muted to-primary/5">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-primary mx-auto mb-3" />
          <p className="text-sm font-medium">San Francisco, CA</p>
          <p className="text-xs text-muted-foreground">123 Innovation Way</p>
        </div>
      </div>
    </div>

    <div className="p-8 bg-card">
      <h2 className="text-2xl font-bold mb-2">Get in Touch</h2>
      <p className="text-sm text-muted-foreground mb-6">We'd love to hear from you.</p>
      
      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input placeholder="First name" />
          <Input placeholder="Last name" />
        </div>
        <Input type="email" placeholder="Email address" />
        <Textarea placeholder="Your message" rows={4} />
        <Button className="w-full">Send Message</Button>
      </form>
    </div>
  </div>
);`;
