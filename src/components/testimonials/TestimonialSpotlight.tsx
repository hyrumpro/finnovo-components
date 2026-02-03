import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const TestimonialSpotlight = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-card border border-border rounded-3xl p-8 md:p-12 lg:p-16 overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <Quote className="w-16 h-16 text-primary/20 mb-6" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            
            <p className="text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed mb-8 font-medium">
              "This platform revolutionized our entire workflow. We went from chaos to clarity in just weeks. 
              The team's dedication to customer success is unmatched. I can't imagine running our business without it."
            </p>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                JD
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">Jennifer Davis</p>
                <p className="text-muted-foreground">Chief Operating Officer at Enterprise Solutions Inc.</p>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-border">
              <div className="flex flex-wrap gap-8">
                <div>
                  <p className="text-3xl font-bold text-foreground">300%</p>
                  <p className="text-sm text-muted-foreground">Productivity increase</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">50+</p>
                  <p className="text-sm text-muted-foreground">Hours saved weekly</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">$2M</p>
                  <p className="text-sm text-muted-foreground">Revenue generated</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const TestimonialSpotlightCode = `import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const TestimonialSpotlight = () => {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-card border border-border rounded-3xl p-8 md:p-12 lg:p-16 overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <Quote className="w-16 h-16 text-primary/20 mb-6" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            
            <p className="text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed mb-8 font-medium">
              "This platform revolutionized our entire workflow. We went from chaos to clarity in just weeks. 
              The team's dedication to customer success is unmatched. I can't imagine running our business without it."
            </p>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                JD
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">Jennifer Davis</p>
                <p className="text-muted-foreground">Chief Operating Officer at Enterprise Solutions Inc.</p>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-border">
              <div className="flex flex-wrap gap-8">
                <div>
                  <p className="text-3xl font-bold text-foreground">300%</p>
                  <p className="text-sm text-muted-foreground">Productivity increase</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">50+</p>
                  <p className="text-sm text-muted-foreground">Hours saved weekly</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">$2M</p>
                  <p className="text-sm text-muted-foreground">Revenue generated</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSpotlight;`;

export default TestimonialSpotlight;
