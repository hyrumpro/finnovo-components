import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const timeSlots = [
  { time: "9:00 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "11:00 AM", available: true },
  { time: "2:00 PM", available: true },
  { time: "3:00 PM", available: true },
  { time: "4:00 PM", available: false },
];

const ContactSchedule = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Calendar className="w-7 h-7 text-primary" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Schedule a Call
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8 text-sm">
          Pick a time that works for you. We'll discuss how we can help you achieve your goals.
        </p>

        {/* Date picker placeholder */}
        <div className="bg-card rounded-xl border border-border p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" size="sm">&lt;</Button>
            <span className="font-semibold text-foreground">February 2026</span>
            <Button variant="ghost" size="sm">&gt;</Button>
          </div>
          
          <div className="grid grid-cols-7 gap-2 text-xs text-muted-foreground mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="py-2 text-center">{day}</div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
              <button
                key={day}
                className={`py-2 text-sm rounded-lg transition-colors ${
                  day === 15 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Time slots */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-6">
          {timeSlots.map((slot) => (
            <button
              key={slot.time}
              disabled={!slot.available}
              className={`py-3 text-sm rounded-lg border transition-colors ${
                slot.available
                  ? 'border-border bg-card hover:border-primary text-foreground'
                  : 'border-border/50 bg-muted/50 text-muted-foreground cursor-not-allowed'
              }`}
            >
              {slot.time}
            </button>
          ))}
        </div>

        <Button size="lg" className="gap-2">
          Confirm Booking
          <ArrowRight className="w-4 h-4" />
        </Button>
      </motion.div>
    </div>
  );
};

export default ContactSchedule;

export const ContactScheduleCode = `import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const timeSlots = [
  { time: "9:00 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "11:00 AM", available: true },
  // ... more slots
];

const ContactSchedule = () => (
  <div className="text-center">
    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
      <Calendar className="w-7 h-7 text-primary" />
    </div>
    <h2 className="text-3xl font-bold mb-2">Schedule a Call</h2>
    <p className="text-muted-foreground max-w-md mx-auto mb-8">Pick a time that works for you.</p>

    {/* Calendar component */}
    <div className="bg-card rounded-xl border p-6 mb-6">
      {/* Date picker UI */}
    </div>

    {/* Time slots grid */}
    <div className="grid grid-cols-6 gap-2 mb-6">
      {timeSlots.map((slot) => (
        <button
          key={slot.time}
          disabled={!slot.available}
          className="py-3 text-sm rounded-lg border hover:border-primary"
        >
          {slot.time}
        </button>
      ))}
    </div>

    <Button size="lg" className="gap-2">Confirm Booking <ArrowRight className="w-4 h-4" /></Button>
  </div>
);`;
