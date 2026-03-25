import { FadeIn, staggerContainer, staggerItem } from "../ui/fade-in";
import { Bot, CalendarCheck, MessageSquare, Zap, FileCheck, Database } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Bot className="w-6 h-6 text-accent" />,
    title: "AI Receptionist",
    description: "Holds natural, two-way conversations with callers — answers questions about your services, pricing, and availability, schedules and reschedules appointments, and handles inquiries the way a knowledgeable front desk team member would, 24/7."
  },
  {
    icon: <CalendarCheck className="w-6 h-6 text-accent" />,
    title: "Smart Scheduling",
    description: "Offers available slots, syncs with your business calendar, and updates automatically."
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-accent" />,
    title: "SMS Confirmations",
    description: "Sends branded confirmation and reminder texts automatically to reduce no-shows."
  },
  {
    icon: <Zap className="w-6 h-6 text-accent" />,
    title: "Lead Follow-Up",
    description: "Instantly follows up with new leads via text or email so opportunities never go cold."
  },
  {
    icon: <FileCheck className="w-6 h-6 text-accent" />,
    title: "Estimate & Invoice Nudges",
    description: "Automatically nudges customers to approve estimates and pay invoices faster."
  },
  {
    icon: <Database className="w-6 h-6 text-accent" />,
    title: "CRM Workflow Sync",
    description: "Logs customer info, updates records, and drastically reduces manual data entry."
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
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
