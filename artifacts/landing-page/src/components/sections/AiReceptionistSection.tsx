import { FadeIn, staggerContainer, staggerItem } from "../ui/fade-in";
import { motion } from "framer-motion";
import {
  Phone, CalendarCheck, CalendarX, HelpCircle, Clock, MessageSquare, Star, ArrowRight
} from "lucide-react";

const capabilities = [
  {
    icon: <Phone className="w-5 h-5" />,
    title: "Answers Every Inbound Call",
    detail: "Never send a customer to voicemail again. Your AI receptionist picks up every call, 24 hours a day, 7 days a week — including evenings, weekends, and holidays.",
  },
  {
    icon: <CalendarCheck className="w-5 h-5" />,
    title: "Books New Appointments",
    detail: "Callers can book an appointment right on the call. The AI checks your real-time availability and schedules directly to your calendar — no staff involvement needed.",
  },
  {
    icon: <CalendarX className="w-5 h-5" />,
    title: "Handles Reschedules & Cancellations",
    detail: "Customers can change or cancel appointments over the phone without tying up your staff. The system updates your calendar automatically and sends confirmation texts.",
  },
  {
    icon: <HelpCircle className="w-5 h-5" />,
    title: "Answers Questions About Your Services",
    detail: "Trained on your business — your services, pricing, hours, location, and FAQs. Callers get accurate answers instantly without waiting on hold or speaking to staff.",
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Captures After-Hours Leads",
    detail: "When a potential customer calls outside business hours, the AI engages them, gathers their info, and automatically follows up the next morning so no opportunity is lost.",
  },
  {
    icon: <MessageSquare className="w-5 h-5" />,
    title: "Sends Instant SMS Confirmations",
    detail: "After every call interaction, a branded text confirmation is sent to the customer with their appointment details, your address, and a link to reschedule if needed.",
  },
];

const callExamples = [
  { caller: "Caller", text: "Hi, I'd like to schedule a cleaning appointment." },
  { caller: "AI", text: "Of course! I have openings this Thursday at 10am or Friday at 2pm. Which works best for you?" },
  { caller: "Caller", text: "Friday at 2pm works." },
  { caller: "AI", text: "Perfect! I've booked you for Friday at 2pm. You'll receive a confirmation text shortly. Is there anything else I can help you with?" },
];

export function AiReceptionistSection() {
  return (
    <section id="ai-receptionist" className="py-24 bg-primary/5 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent font-medium text-sm mb-6 border border-accent/20">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Core Feature
          </div>
          <h2 className="text-4xl font-extrabold text-foreground mb-5 text-balance">
            Your Business Gets a <span className="text-accent">24/7 AI Receptionist</span> That Never Misses a Call
          </h2>
          <p className="text-lg text-muted-foreground">
            Trained on your services, hours, and scheduling — it handles real inbound calls just like a front desk team member, without the payroll cost.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Capability List */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {capabilities.map((cap, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="flex gap-4 p-5 bg-white rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-accent/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                  {cap.icon}
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{cap.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cap.detail}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Mock Call UI */}
          <FadeIn direction="left" delay={0.2} className="sticky top-28">
            <div className="bg-white rounded-3xl border border-border shadow-xl overflow-hidden">

              {/* Phone header */}
              <div className="bg-primary px-6 py-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Inbound Call</p>
                  <p className="text-white/60 text-xs">AI Receptionist Active</p>
                </div>
                <div className="ml-auto flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/70 text-xs font-medium">Live</span>
                </div>
              </div>

              {/* Conversation */}
              <div className="p-6 space-y-4">
                {callExamples.map((line, i) => (
                  <div key={i} className={`flex gap-3 ${line.caller === "AI" ? "flex-row-reverse" : ""}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                      line.caller === "AI"
                        ? "bg-accent text-white"
                        : "bg-gray-100 text-muted-foreground"
                    }`}>
                      {line.caller === "AI" ? "AI" : "C"}
                    </div>
                    <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      line.caller === "AI"
                        ? "bg-accent text-white rounded-tr-sm"
                        : "bg-gray-50 text-foreground border border-border rounded-tl-sm"
                    }`}>
                      {line.text}
                    </div>
                  </div>
                ))}

                {/* Result pill */}
                <div className="pt-2">
                  <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CalendarCheck className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-green-800">Appointment Booked Automatically</p>
                      <p className="text-xs text-green-600">Friday 2:00 PM · Confirmation sent via SMS</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats strip */}
              <div className="border-t border-border px-6 py-4 bg-gray-50 grid grid-cols-3 gap-4">
                {[
                  { value: "24/7", label: "Call Coverage" },
                  { value: "< 2s", label: "Answer Time" },
                  { value: "0", label: "Missed Calls" },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-xl font-extrabold text-accent">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Review quote */}
            <div className="mt-6 p-5 bg-white rounded-2xl border border-border shadow-sm flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex text-yellow-400 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
              </div>
              <div>
                <p className="text-sm text-foreground leading-relaxed">
                  "The AI handles our phones after hours and on weekends. We've booked dozens of appointments we would have completely missed before."
                </p>
                <p className="text-xs text-muted-foreground mt-2 font-medium">— Practice Manager, Dental Office</p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <a
                href="#cta"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-accent text-white font-semibold shadow-lg shadow-accent/20 hover:bg-accent/90 hover:-translate-y-0.5 transition-all"
              >
                See the AI Receptionist in Action
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
