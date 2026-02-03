import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Alex T.", content: "Incredible product!", rating: 5 },
  { name: "Maria S.", content: "Saved us so much time", rating: 5 },
  { name: "John D.", content: "Best in class solution", rating: 5 },
  { name: "Emily R.", content: "Highly recommended", rating: 5 },
  { name: "Chris P.", content: "Game changer for us", rating: 5 },
  { name: "Lisa M.", content: "Outstanding support", rating: 5 },
];

const TestimonialMarquee = () => {
  return (
    <section className="py-16 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Loved by teams everywhere
          </h2>
          <p className="text-muted-foreground">
            Real feedback from real customers
          </p>
        </motion.div>
      </div>

      {/* Marquee container */}
      <div className="relative">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
        
        {/* First row - left to right */}
        <div className="flex gap-4 mb-4 animate-marquee">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-64 bg-card border border-border rounded-xl p-4"
            >
              <div className="flex gap-0.5 mb-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-foreground text-sm mb-2">"{testimonial.content}"</p>
              <p className="text-xs text-muted-foreground">— {testimonial.name}</p>
            </div>
          ))}
        </div>
        
        {/* Second row - right to left */}
        <div className="flex gap-4 animate-marquee-reverse">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-64 bg-card border border-border rounded-xl p-4"
            >
              <div className="flex gap-0.5 mb-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-foreground text-sm mb-2">"{testimonial.content}"</p>
              <p className="text-xs text-muted-foreground">— {testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export const TestimonialMarqueeCode = `import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Alex T.", content: "Incredible product!", rating: 5 },
  { name: "Maria S.", content: "Saved us so much time", rating: 5 },
  { name: "John D.", content: "Best in class solution", rating: 5 },
  { name: "Emily R.", content: "Highly recommended", rating: 5 },
  { name: "Chris P.", content: "Game changer for us", rating: 5 },
  { name: "Lisa M.", content: "Outstanding support", rating: 5 },
];

const TestimonialMarquee = () => {
  return (
    <section className="py-16 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Loved by teams everywhere
          </h2>
          <p className="text-muted-foreground">
            Real feedback from real customers
          </p>
        </motion.div>
      </div>

      {/* Marquee container */}
      <div className="relative">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
        
        {/* First row - left to right */}
        <div className="flex gap-4 mb-4 animate-marquee">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-64 bg-card border border-border rounded-xl p-4"
            >
              <div className="flex gap-0.5 mb-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-foreground text-sm mb-2">"{testimonial.content}"</p>
              <p className="text-xs text-muted-foreground">— {testimonial.name}</p>
            </div>
          ))}
        </div>
        
        {/* Second row - right to left */}
        <div className="flex gap-4 animate-marquee-reverse">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-64 bg-card border border-border rounded-xl p-4"
            >
              <div className="flex gap-0.5 mb-2">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-foreground text-sm mb-2">"{testimonial.content}"</p>
              <p className="text-xs text-muted-foreground">— {testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{\`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 30s linear infinite;
        }
      \`}</style>
    </section>
  );
};

export default TestimonialMarquee;`;

export default TestimonialMarquee;
