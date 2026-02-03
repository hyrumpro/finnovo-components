import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Alex Morgan",
    role: "CEO",
    content: "Simple, elegant, effective. Exactly what we needed.",
  },
  {
    name: "Jordan Lee",
    role: "Designer",
    content: "The design system is beautiful and consistent.",
  },
  {
    name: "Casey Smith",
    role: "Developer",
    content: "Best developer experience I've encountered.",
  },
];

const TestimonialMinimal = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
            What people are saying
          </h2>
        </motion.div>

        <div className="space-y-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-lg md:text-xl text-foreground mb-3 italic">
                "{testimonial.content}"
              </p>
              <p className="text-sm text-muted-foreground">
                — {testimonial.name}, {testimonial.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialMinimalCode = `import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Alex Morgan",
    role: "CEO",
    content: "Simple, elegant, effective. Exactly what we needed.",
  },
  {
    name: "Jordan Lee",
    role: "Designer",
    content: "The design system is beautiful and consistent.",
  },
  {
    name: "Casey Smith",
    role: "Developer",
    content: "Best developer experience I've encountered.",
  },
];

const TestimonialMinimal = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
            What people are saying
          </h2>
        </motion.div>

        <div className="space-y-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-lg md:text-xl text-foreground mb-3 italic">
                "{testimonial.content}"
              </p>
              <p className="text-sm text-muted-foreground">
                — {testimonial.name}, {testimonial.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialMinimal;`;

export default TestimonialMinimal;
