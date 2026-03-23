import { FadeIn, staggerContainer, staggerItem } from "../ui/fade-in";
import { PhoneMissed, Clock, UserX, CalendarClock, DollarSign, Users } from "lucide-react";
import { motion } from "framer-motion";

const problems = [
  {
    icon: <PhoneMissed className="w-6 h-6 text-red-500" />,
    title: "Missed Calls = Lost Revenue",
    description: "Every time the phone rings and goes to voicemail, your competitor gets the business."
  },
  {
    icon: <CalendarClock className="w-6 h-6 text-orange-500" />,
    title: "Scheduling Eats Up Time",
    description: "Your staff spends hours playing phone tag just to get a single appointment on the calendar."
  },
  {
    icon: <UserX className="w-6 h-6 text-red-500" />,
    title: "Leads Go Cold Fast",
    description: "Without instant follow-up, potential customers lose interest and move on within minutes."
  },
  {
    icon: <Clock className="w-6 h-6 text-orange-500" />,
    title: "Repetitive Admin Waste",
    description: "Your team is bogged down by manual data entry, sending reminders, and routine paperwork."
  },
  {
    icon: <DollarSign className="w-6 h-6 text-red-500" />,
    title: "Unpaid Invoices Hurt Cash Flow",
    description: "Chasing down payments and approvals takes time and creates awkward customer interactions."
  },
  {
    icon: <Users className="w-6 h-6 text-orange-500" />,
    title: "Overloaded Office Staff",
    description: "Front desk teams are burned out trying to balance in-person service with ringing phones."
  }
];

export function ProblemSection() {
  return (
    <section className="py-24 bg-gray-50 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-primary mb-6">Sound Familiar?</h2>
          <p className="text-lg text-muted-foreground">
            Service businesses run on thin margins and tight schedules. These inefficiencies aren't just annoying—they add up to major lost revenue and wasted payroll.
          </p>
        </FadeIn>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {problems.map((problem, i) => (
            <motion.div key={i} variants={staggerItem} className="bg-white rounded-2xl p-8 shadow-sm border border-border/60 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-6">
                {problem.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{problem.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
