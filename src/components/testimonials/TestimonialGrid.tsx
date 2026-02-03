import { motion } from "framer-motion";
import { Star, BadgeCheck } from "lucide-react";

const testimonials = [
  {
    name: "Chris Anderson",
    role: "Founder",
    company: "TechStart",
    avatar: "CA",
    content: "Exceptional product that delivers on every promise. The onboarding was smooth and the results were immediate.",
    rating: 5,
    verified: true,
  },
  {
    name: "Rachel Green",
    role: "Head of Growth",
    company: "ScaleUp Co",
    avatar: "RG",
    content: "We've seen a 40% increase in team efficiency since implementing this solution. Highly recommend!",
    rating: 5,
    verified: true,
  },
  {
    name: "Tom Bradley",
    role: "Engineering Manager",
    company: "DevCorp",
    avatar: "TB",
    content: "The API is well-documented and the integration was painless. Our developers love working with it.",
    rating: 5,
    verified: false,
  },
  {
    name: "Nina Patel",
    role: "Operations Lead",
    company: "FastTrack",
    avatar: "NP",
    content: "Customer support is phenomenal. They helped us customize the solution to fit our unique needs.",
    rating: 5,
    verified: true,
  },
];

const TestimonialGrid = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trusted by growing teams
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how teams are transforming their workflows
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      {testimonial.verified && (
                        <BadgeCheck className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
              </div>
              <p className="text-foreground">{testimonial.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialGridCode = `import { motion } from "framer-motion";
import { Star, BadgeCheck } from "lucide-react";

const testimonials = [
  {
    name: "Chris Anderson",
    role: "Founder",
    company: "TechStart",
    avatar: "CA",
    content: "Exceptional product that delivers on every promise. The onboarding was smooth and the results were immediate.",
    rating: 5,
    verified: true,
  },
  {
    name: "Rachel Green",
    role: "Head of Growth",
    company: "ScaleUp Co",
    avatar: "RG",
    content: "We've seen a 40% increase in team efficiency since implementing this solution. Highly recommend!",
    rating: 5,
    verified: true,
  },
  {
    name: "Tom Bradley",
    role: "Engineering Manager",
    company: "DevCorp",
    avatar: "TB",
    content: "The API is well-documented and the integration was painless. Our developers love working with it.",
    rating: 5,
    verified: false,
  },
  {
    name: "Nina Patel",
    role: "Operations Lead",
    company: "FastTrack",
    avatar: "NP",
    content: "Customer support is phenomenal. They helped us customize the solution to fit our unique needs.",
    rating: 5,
    verified: true,
  },
];

const TestimonialGrid = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trusted by growing teams
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how teams are transforming their workflows
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      {testimonial.verified && (
                        <BadgeCheck className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
              </div>
              <p className="text-foreground">{testimonial.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialGrid;`;

export default TestimonialGrid;
