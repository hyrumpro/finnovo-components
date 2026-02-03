import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "James Wilson",
    role: "Startup Founder",
    avatar: "JW",
    content: "Game-changing platform. We scaled from 10 to 100 employees while keeping our operations smooth.",
    rating: 5,
    featured: true,
  },
  {
    name: "Lisa Park",
    role: "Marketing Director",
    avatar: "LP",
    content: "The analytics dashboard is incredible.",
    rating: 5,
    featured: false,
  },
  {
    name: "Robert Chen",
    role: "Tech Lead",
    avatar: "RC",
    content: "Integration was seamless. Our dev team was up and running in hours, not weeks. The API documentation is top-notch.",
    rating: 5,
    featured: false,
  },
  {
    name: "Amanda Foster",
    role: "COO",
    avatar: "AF",
    content: "Best decision we made this year.",
    rating: 5,
    featured: false,
  },
  {
    name: "Kevin Martinez",
    role: "Product Designer",
    avatar: "KM",
    content: "The UI/UX is phenomenal. It's clear the team puts user experience first. Every feature feels intuitive and well-thought-out.",
    rating: 5,
    featured: true,
  },
  {
    name: "Sophie Turner",
    role: "Data Analyst",
    avatar: "ST",
    content: "Data visualization features are excellent.",
    rating: 5,
    featured: false,
  },
];

const TestimonialMasonry = () => {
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
            Wall of Love
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers
          </p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`break-inside-avoid bg-card border border-border rounded-xl p-5 ${
                testimonial.featured ? "ring-2 ring-primary/20" : ""
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-foreground text-sm">{testimonial.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialMasonryCode = `import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "James Wilson",
    role: "Startup Founder",
    avatar: "JW",
    content: "Game-changing platform. We scaled from 10 to 100 employees while keeping our operations smooth.",
    rating: 5,
    featured: true,
  },
  {
    name: "Lisa Park",
    role: "Marketing Director",
    avatar: "LP",
    content: "The analytics dashboard is incredible.",
    rating: 5,
    featured: false,
  },
  {
    name: "Robert Chen",
    role: "Tech Lead",
    avatar: "RC",
    content: "Integration was seamless. Our dev team was up and running in hours, not weeks. The API documentation is top-notch.",
    rating: 5,
    featured: false,
  },
  {
    name: "Amanda Foster",
    role: "COO",
    avatar: "AF",
    content: "Best decision we made this year.",
    rating: 5,
    featured: false,
  },
  {
    name: "Kevin Martinez",
    role: "Product Designer",
    avatar: "KM",
    content: "The UI/UX is phenomenal. It's clear the team puts user experience first. Every feature feels intuitive and well-thought-out.",
    rating: 5,
    featured: true,
  },
  {
    name: "Sophie Turner",
    role: "Data Analyst",
    avatar: "ST",
    content: "Data visualization features are excellent.",
    rating: 5,
    featured: false,
  },
];

const TestimonialMasonry = () => {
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
            Wall of Love
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers
          </p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={\`break-inside-avoid bg-card border border-border rounded-xl p-5 \${
                testimonial.featured ? "ring-2 ring-primary/20" : ""
              }\`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-foreground text-sm">{testimonial.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialMasonry;`;

export default TestimonialMasonry;
