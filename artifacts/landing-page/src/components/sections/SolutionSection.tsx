import { FadeIn, staggerContainer, staggerItem } from "../ui/fade-in";
import { Bot, CalendarCheck, MessageSquare, Zap, FileCheck, Database } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Bot className="w-6 h-6 text-accent" />,
    title: "AI Receptionist",
    description: "Holds natural, two-way conversations with callers — answers questions about your services, pricing, and availability, schedules and reschedules appointments, and handles inquiries the way a knowledgeable front desk team member would, 24/7.",
    result: "Every call gets answered. No more lost leads, no more voicemails that never get returned."
  },
  {
    icon: <CalendarCheck className="w-6 h-6 text-accent" />,
    title: "Smart Scheduling",
    description: "Offers real-time available appointment slots, syncs directly with your business calendar, and handles confirmations automatically — no back-and-forth required.",
    result: "Your schedule stays full without your staff spending hours coordinating bookings."
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-accent" />,
    title: "SMS Confirmations & Reminders",
    description: "Sends branded appointment confirmations and multi-step reminder texts automatically — timed to arrive when they're most effective at preventing cancellations.",
    result: "Fewer no-shows means more revenue captured from appointments already on your books."
  },
  {
    icon: <Zap className="w-6 h-6 text-accent" />,
    title: "Lead Follow-Up Automation",
    description: "The moment a new lead comes in, an immediate and personalized follow-up goes out via text or email — before they've had a chance to contact a competitor.",
    result: "Faster response times dramatically increase conversion rates and booked appointments."
  },
  {
    icon: <FileCheck className="w-6 h-6 text-accent" />,
    title: "Estimate & Invoice Nudges",
    description: "Automatically sends timely follow-ups to customers with open estimates or unpaid invoices, keeping deals moving without your staff having to chase anyone down.",
    result: "More approved estimates and faster payments mean healthier cash flow with less effort."
  },
  {
    icon: <Database className="w-6 h-6 text-accent" />,
    title: "CRM Workflow Sync",
    description: "Customer information, appointment history, and interaction records are automatically logged and updated — keeping your data accurate without anyone lifting a finger.",
    result: "Your team spends less time on data entry and more time on work that actually drives revenue."
  }
];

export function SolutionSection() {
  return (
    <section id="solutions" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5">
            <FadeIn>
              <h2 className="text-4xl font-extrabold text-foreground mb-6 text-balance">
                Automation That Works Like a <span className="text-accent">24/7 Front Desk Team</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Imagine a team member that never sleeps, never misses a call, and never forgets to follow up. Our system works silently in the background so you can focus on the work that matters.
              </p>
              <img
                src={`${import.meta.env.BASE_URL}images/workflow-nodes.png`}
                alt="Workflow Automation"
                className="rounded-2xl shadow-xl border border-border/50"
              />
            </FadeIn>
          </div>

          <div className="lg:col-span-7">
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {features.map((feature, i) => (
                <motion.div 
                  key={i} 
                  variants={staggerItem}
                  className="p-6 rounded-2xl border border-border hover:border-accent/30 bg-card shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{feature.description}</p>
                  <p className="text-xs font-semibold text-accent border-t border-accent/10 pt-3">→ {feature.result}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
