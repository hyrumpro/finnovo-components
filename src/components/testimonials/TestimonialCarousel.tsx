import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Alexandra Kim",
    role: "VP of Engineering at CloudScale",
    avatar: "AK",
    content: "We've tried many solutions before, but nothing comes close to this. The integration was seamless and our team adopted it within days. Our deployment time decreased by 60%.",
    rating: 5,
    company: "CloudScale",
  },
  {
    name: "David Thompson",
    role: "CTO at FinanceHub",
    avatar: "DT",
    content: "The ROI was immediate. Within the first quarter, we saw a 3x improvement in our workflow efficiency. The customer support team is incredibly responsive.",
    rating: 5,
    company: "FinanceHub",
  },
  {
    name: "Maria Santos",
    role: "Director of Operations at GrowthLabs",
    avatar: "MS",
    content: "This has become an essential part of our tech stack. The analytics features alone have helped us make better data-driven decisions.",
    rating: 5,
    company: "GrowthLabs",
  },
];

const TestimonialCarousel = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What our customers say
          </h2>
          <p className="text-muted-foreground">
            Trusted by industry leaders worldwide
          </p>
        </motion.div>

        <div className="relative">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-foreground mb-8 leading-relaxed">
                  "{testimonials[current].content}"
                </p>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {testimonials[current].avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonials[current].name}</p>
                    <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mt-6">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === current ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export const TestimonialCarouselCode = `import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Alexandra Kim",
    role: "VP of Engineering at CloudScale",
    avatar: "AK",
    content: "We've tried many solutions before, but nothing comes close to this. The integration was seamless and our team adopted it within days. Our deployment time decreased by 60%.",
    rating: 5,
    company: "CloudScale",
  },
  {
    name: "David Thompson",
    role: "CTO at FinanceHub",
    avatar: "DT",
    content: "The ROI was immediate. Within the first quarter, we saw a 3x improvement in our workflow efficiency. The customer support team is incredibly responsive.",
    rating: 5,
    company: "FinanceHub",
  },
  {
    name: "Maria Santos",
    role: "Director of Operations at GrowthLabs",
    avatar: "MS",
    content: "This has become an essential part of our tech stack. The analytics features alone have helped us make better data-driven decisions.",
    rating: 5,
    company: "GrowthLabs",
  },
];

const TestimonialCarousel = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What our customers say
          </h2>
          <p className="text-muted-foreground">
            Trusted by industry leaders worldwide
          </p>
        </motion.div>

        <div className="relative">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-foreground mb-8 leading-relaxed">
                  "{testimonials[current].content}"
                </p>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {testimonials[current].avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonials[current].name}</p>
                    <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mt-6">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={\`w-2 h-2 rounded-full transition-colors \${
                    index === current ? "bg-primary" : "bg-muted-foreground/30"
                  }\`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;`;

export default TestimonialCarousel;
