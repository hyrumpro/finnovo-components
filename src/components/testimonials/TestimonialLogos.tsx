import { motion } from "framer-motion";
import { Star } from "lucide-react";

const companies = [
  { name: "Acme Corp", logo: "AC" },
  { name: "TechFlow", logo: "TF" },
  { name: "InnovateLab", logo: "IL" },
  { name: "DataSync", logo: "DS" },
  { name: "CloudNine", logo: "CN" },
];

const testimonial = {
  content: "The best decision we made was switching to this platform. Our entire team's productivity has increased dramatically.",
  name: "Jessica Lee",
  role: "VP of Engineering",
  company: "TechFlow",
  avatar: "JL",
};

const TestimonialLogos = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-muted-foreground mb-6">Trusted by leading companies</p>
          <div className="flex flex-wrap justify-center gap-8">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center text-muted-foreground font-bold text-lg"
              >
                {company.logo}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-2xl p-8 md:p-10 text-center"
        >
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
            ))}
          </div>
          <p className="text-lg md:text-xl text-foreground mb-6 max-w-2xl mx-auto">
            "{testimonial.content}"
          </p>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
              {testimonial.avatar}
            </div>
            <div>
              <p className="font-semibold text-foreground">{testimonial.name}</p>
              <p className="text-sm text-muted-foreground">
                {testimonial.role} at {testimonial.company}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const TestimonialLogosCode = `import { motion } from "framer-motion";
import { Star } from "lucide-react";

const companies = [
  { name: "Acme Corp", logo: "AC" },
  { name: "TechFlow", logo: "TF" },
  { name: "InnovateLab", logo: "IL" },
  { name: "DataSync", logo: "DS" },
  { name: "CloudNine", logo: "CN" },
];

const testimonial = {
  content: "The best decision we made was switching to this platform. Our entire team's productivity has increased dramatically.",
  name: "Jessica Lee",
  role: "VP of Engineering",
  company: "TechFlow",
  avatar: "JL",
};

const TestimonialLogos = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-muted-foreground mb-6">Trusted by leading companies</p>
          <div className="flex flex-wrap justify-center gap-8">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center text-muted-foreground font-bold text-lg"
              >
                {company.logo}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-2xl p-8 md:p-10 text-center"
        >
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
            ))}
          </div>
          <p className="text-lg md:text-xl text-foreground mb-6 max-w-2xl mx-auto">
            "{testimonial.content}"
          </p>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
              {testimonial.avatar}
            </div>
            <div>
              <p className="font-semibold text-foreground">{testimonial.name}</p>
              <p className="text-sm text-muted-foreground">
                {testimonial.role} at {testimonial.company}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialLogos;`;

export default TestimonialLogos;
