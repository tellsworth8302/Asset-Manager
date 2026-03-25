import { useState } from "react";
import { FadeIn, staggerContainer, staggerItem } from "../ui/fade-in";
import { Bot, CalendarCheck, MessageSquare, Zap, FileCheck, Database, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    icon: <Bot className="w-6 h-6 text-accent" />,
    title: "AI Receptionist",
    description: "Answers calls, handles questions, and books appointments 24/7 without a break.",
    detail: "Holds natural, two-way conversations with callers — answers questions about your services, pricing, and availability, schedules and reschedules appointments, and handles inquiries the way a knowledgeable front desk team member would, around the clock.",
    result: "Every call gets answered. No more lost leads, no more voicemails that never get returned."
  },
  {
    icon: <CalendarCheck className="w-6 h-6 text-accent" />,
    title: "Smart Scheduling",
    description: "Offers available slots, syncs with your business calendar, and updates automatically.",
    detail: "Offers real-time available appointment slots, syncs directly with your business calendar, and handles confirmations automatically — no back-and-forth required between staff and customers.",
    result: "Your schedule stays full without your staff spending hours coordinating bookings."
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-accent" />,
    title: "SMS Confirmations",
    description: "Sends branded confirmation and reminder texts automatically to reduce no-shows.",
    detail: "Sends branded appointment confirmations and multi-step reminder texts automatically — timed to arrive when they're most effective at preventing cancellations and keeping customers engaged.",
    result: "Fewer no-shows means more revenue captured from appointments already on your books."
  },
  {
    icon: <Zap className="w-6 h-6 text-accent" />,
    title: "Lead Follow-Up",
    description: "Instantly follows up with new leads via text or email so opportunities never go cold.",
    detail: "The moment a new lead comes in, an immediate and personalized follow-up goes out via text or email — before they've had a chance to contact a competitor. Multi-touch sequences keep you top of mind.",
    result: "Faster response times dramatically increase conversion rates and booked appointments."
  },
  {
    icon: <FileCheck className="w-6 h-6 text-accent" />,
    title: "Estimate & Invoice Nudges",
    description: "Automatically nudges customers to approve estimates and pay invoices faster.",
    detail: "Automatically sends timely follow-ups to customers with open estimates or unpaid invoices, keeping deals moving without your staff having to manually chase anyone down.",
    result: "More approved estimates and faster payments mean healthier cash flow with less effort."
  },
  {
    icon: <Database className="w-6 h-6 text-accent" />,
    title: "CRM Workflow Sync",
    description: "Logs customer info, updates records, and drastically reduces manual data entry.",
    detail: "Customer information, appointment history, and interaction records are automatically logged and updated — keeping your data accurate and your team informed without anyone lifting a finger.",
    result: "Your team spends less time on data entry and more time on work that actually drives revenue."
  }
];

export function SolutionSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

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
                  className="relative"
                >
                  <div
                    onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                    className={`p-6 rounded-2xl border cursor-pointer bg-card shadow-sm transition-all group select-none ${
                      activeIndex === i
                        ? "border-accent/50 shadow-md"
                        : "border-border hover:border-accent/30 hover:shadow-md"
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                    <p className="text-xs text-accent font-medium mt-3">Click to learn more</p>
                  </div>

                  {/* Popover cloud */}
                  <AnimatePresence>
                    {activeIndex === i && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-50 left-0 right-0 top-[calc(100%+10px)] bg-white border border-accent/20 rounded-2xl shadow-2xl p-5"
                        style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.12))" }}
                      >
                        {/* Caret */}
                        <div className="absolute -top-2 left-8 w-4 h-4 bg-white border-l border-t border-accent/20 rotate-45" />

                        <button
                          onClick={(e) => { e.stopPropagation(); setActiveIndex(null); }}
                          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>

                        <h4 className="font-bold text-foreground mb-2">{feature.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-3">{feature.detail}</p>
                        <div className="border-t border-accent/10 pt-3 flex items-start gap-2">
                          <span className="text-accent font-bold text-sm mt-0.5">→</span>
                          <p className="text-sm font-semibold text-accent">{feature.result}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
