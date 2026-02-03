import { motion } from "framer-motion";
import { Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Michael Brown",
    role: "CEO at InnovateTech",
    avatar: "MB",
    quote: "Transformed our entire operation",
    duration: "2:34",
  },
  {
    name: "Sarah Wilson",
    role: "CTO at DataFlow",
    avatar: "SW",
    quote: "The best investment we've made",
    duration: "1:45",
  },
  {
    name: "David Kim",
    role: "Founder at StartupXYZ",
    avatar: "DK",
    quote: "Incredible results in just weeks",
    duration: "3:12",
  },
];

const TestimonialVideo = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Customer Stories
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear directly from our customers about their experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-colors"
            >
              {/* Video thumbnail placeholder */}
              <div className="relative aspect-video bg-muted flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <Button
                  size="icon"
                  className="relative z-10 w-14 h-14 rounded-full bg-primary/90 hover:bg-primary group-hover:scale-110 transition-transform"
                >
                  <Play className="w-6 h-6 fill-primary-foreground text-primary-foreground ml-0.5" />
                </Button>
                <span className="absolute bottom-3 right-3 text-xs bg-background/80 px-2 py-1 rounded text-foreground">
                  {testimonial.duration}
                </span>
              </div>
              
              <div className="p-5">
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-foreground font-medium mb-3">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialVideoCode = `import { motion } from "framer-motion";
import { Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Michael Brown",
    role: "CEO at InnovateTech",
    avatar: "MB",
    quote: "Transformed our entire operation",
    duration: "2:34",
  },
  {
    name: "Sarah Wilson",
    role: "CTO at DataFlow",
    avatar: "SW",
    quote: "The best investment we've made",
    duration: "1:45",
  },
  {
    name: "David Kim",
    role: "Founder at StartupXYZ",
    avatar: "DK",
    quote: "Incredible results in just weeks",
    duration: "3:12",
  },
];

const TestimonialVideo = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Customer Stories
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear directly from our customers about their experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-colors"
            >
              {/* Video thumbnail placeholder */}
              <div className="relative aspect-video bg-muted flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <Button
                  size="icon"
                  className="relative z-10 w-14 h-14 rounded-full bg-primary/90 hover:bg-primary group-hover:scale-110 transition-transform"
                >
                  <Play className="w-6 h-6 fill-primary-foreground text-primary-foreground ml-0.5" />
                </Button>
                <span className="absolute bottom-3 right-3 text-xs bg-background/80 px-2 py-1 rounded text-foreground">
                  {testimonial.duration}
                </span>
              </div>
              
              <div className="p-5">
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-foreground font-medium mb-3">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialVideo;`;

export default TestimonialVideo;
