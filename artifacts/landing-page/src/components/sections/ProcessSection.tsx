import { useState } from "react";
import { FadeIn } from "../ui/fade-in";
import { Search, Settings, Activity, TrendingUp, X, Phone, Calendar, MessageSquare, Zap, FileCheck, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const industryDetails: Record<string, {
  emoji: string;
  headline: string;
  description: string;
  automations: { icon: React.ReactNode; title: string; detail: string }[];
}> = {
  "Dental Offices": {
    emoji: "🦷",
    headline: "Run your dental practice like a well-oiled machine",
    description: "Dental offices lose thousands every month to missed calls, no-shows, and manual scheduling. Our AI handles it all.",
    automations: [
      { icon: <Phone className="w-4 h-4" />, title: "24/7 Appointment Booking", detail: "AI answers after-hours calls and books new patient appointments automatically" },
      { icon: <MessageSquare className="w-4 h-4" />, title: "Recall & Recare Reminders", detail: "Automated texts remind patients when they're due for a cleaning or follow-up" },
      { icon: <Calendar className="w-4 h-4" />, title: "No-Show Reduction", detail: "Multi-step reminder sequences dramatically cut no-show rates" },
      { icon: <FileCheck className="w-4 h-4" />, title: "Insurance & Forms Follow-Up", detail: "Automated nudges for outstanding paperwork before appointments" },
    ]
  },
  "Chiropractic Clinics": {
    emoji: "🦴",
    headline: "Keep your adjustment tables full, not your voicemail",
    description: "Chiropractic practices thrive on repeat visits. Our automation keeps patients coming back and your schedule packed.",
    automations: [
      { icon: <Bot className="w-4 h-4" />, title: "New Patient Follow-Up", detail: "Instant follow-up texts when a new patient inquiry comes in" },
      { icon: <Calendar className="w-4 h-4" />, title: "Treatment Plan Scheduling", detail: "Automated booking for recurring adjustment appointments" },
      { icon: <MessageSquare className="w-4 h-4" />, title: "Re-Engagement Campaigns", detail: "Automatically reach out to patients who haven't visited in 60+ days" },
      { icon: <Zap className="w-4 h-4" />, title: "Referral Follow-Up", detail: "Thank-you texts and referral prompts sent automatically after visits" },
    ]
  },
  "Contractors & HVAC": {
    emoji: "🔧",
    headline: "Stop losing jobs to faster-responding competitors",
    description: "In trades, the first contractor to respond wins the job. Our AI makes sure you're always first in line.",
    automations: [
      { icon: <Zap className="w-4 h-4" />, title: "Instant Lead Response", detail: "Auto-text new leads within seconds of inquiry — before competitors can call" },
      { icon: <FileCheck className="w-4 h-4" />, title: "Estimate Follow-Up", detail: "Automated nudges until customers approve or decline estimates" },
      { icon: <Calendar className="w-4 h-4" />, title: "Job Scheduling", detail: "Self-serve booking links sent directly to customers" },
      { icon: <MessageSquare className="w-4 h-4" />, title: "Invoice & Payment Reminders", detail: "Automated payment reminders reduce outstanding balances" },
    ]
  },
  "Medical Offices": {
    emoji: "🏥",
    headline: "Let your staff focus on patients, not paperwork",
    description: "Medical practices are overwhelmed with scheduling, follow-ups, and admin. Automation handles the routine so your team can focus on care.",
    automations: [
      { icon: <Phone className="w-4 h-4" />, title: "After-Hours Call Handling", detail: "AI receptionist takes messages and books appointments 24/7" },
      { icon: <Calendar className="w-4 h-4" />, title: "Appointment Reminders", detail: "HIPAA-friendly reminders reduce no-shows and late cancellations" },
      { icon: <FileCheck className="w-4 h-4" />, title: "Intake Form Automation", detail: "Automated pre-visit forms collected before the patient arrives" },
      { icon: <Bot className="w-4 h-4" />, title: "Referral Coordination", detail: "Automated follow-up on outbound referrals and test results" },
    ]
  },
  "Legal Practices": {
    emoji: "⚖️",
    headline: "Never lose a potential client to a slow intake process",
    description: "Legal clients often contact multiple firms at once. Fast follow-up and streamlined intake wins the case before the consultation.",
    automations: [
      { icon: <Zap className="w-4 h-4" />, title: "Instant Lead Response", detail: "Auto-text potential clients the moment they submit a contact form" },
      { icon: <Calendar className="w-4 h-4" />, title: "Consultation Scheduling", detail: "Self-service booking for initial consultations, synced to attorney calendars" },
      { icon: <FileCheck className="w-4 h-4" />, title: "Intake Automation", detail: "Automated document collection and intake questionnaires" },
      { icon: <MessageSquare className="w-4 h-4" />, title: "Client Update Reminders", detail: "Scheduled updates keep clients informed without manual effort" },
    ]
  },
  "Home Services": {
    emoji: "🏡",
    headline: "Book more jobs without adding office staff",
    description: "Home service businesses live and die by lead speed and follow-up. Our AI makes sure no opportunity slips through the cracks.",
    automations: [
      { icon: <Zap className="w-4 h-4" />, title: "Speed-to-Lead", detail: "Respond to every online inquiry in under 60 seconds, automatically" },
      { icon: <Calendar className="w-4 h-4" />, title: "On-Site Booking", detail: "Customers self-schedule service appointments via SMS link" },
      { icon: <FileCheck className="w-4 h-4" />, title: "Quote Follow-Up", detail: "Multi-touch automated follow-up sequence until quote is accepted" },
      { icon: <MessageSquare className="w-4 h-4" />, title: "Review Requests", detail: "Auto-send Google review requests after job completion" },
    ]
  },
  "Salons & Spas": {
    emoji: "💅",
    headline: "Fill your book and reduce no-shows effortlessly",
    description: "Salons rely on repeat business and a full appointment book. Automation handles reminders, rebooking, and promotions for you.",
    automations: [
      { icon: <Calendar className="w-4 h-4" />, title: "Online Booking", detail: "24/7 appointment booking via text or web without staff involvement" },
      { icon: <MessageSquare className="w-4 h-4" />, title: "Appointment Reminders", detail: "Automated reminders 48 hours and 2 hours before appointments" },
      { icon: <Zap className="w-4 h-4" />, title: "Rebooking Prompts", detail: "Auto-text clients after visits encouraging their next appointment" },
      { icon: <Bot className="w-4 h-4" />, title: "Promo Campaigns", detail: "Automated SMS promotions for slow days or seasonal specials" },
    ]
  },
  "Local Professional Services": {
    emoji: "💼",
    headline: "Scale your service business without scaling your overhead",
    description: "Whether you're an accountant, consultant, or local professional — our automation handles client intake, follow-up, and scheduling.",
    automations: [
      { icon: <Zap className="w-4 h-4" />, title: "Lead Capture & Response", detail: "Instantly engage website visitors and inbound leads via SMS" },
      { icon: <Calendar className="w-4 h-4" />, title: "Consultation Scheduling", detail: "Automated booking links that sync with your calendar in real time" },
      { icon: <MessageSquare className="w-4 h-4" />, title: "Proposal Follow-Up", detail: "Multi-step automated sequences to follow up on sent proposals" },
      { icon: <FileCheck className="w-4 h-4" />, title: "Payment Reminders", detail: "Automated invoice reminders to keep cash flow healthy" },
    ]
  },
  "Roofing Companies": {
    emoji: "🏠",
    headline: "Win more roofing jobs before the competition even calls back",
    description: "Roofing leads move fast — storm damage, urgent repairs, and insurance jobs go to whoever responds first. Our automation makes sure that's you.",
    automations: [
      { icon: <Zap className="w-4 h-4" />, title: "Instant Lead Response", detail: "Auto-text every new lead within seconds so you beat competitors to the job" },
      { icon: <FileCheck className="w-4 h-4" />, title: "Estimate Follow-Up", detail: "Automated multi-touch follow-up until customers approve or decline your quote" },
      { icon: <Calendar className="w-4 h-4" />, title: "Inspection Scheduling", detail: "Self-serve booking links sent directly to homeowners to schedule roof inspections" },
      { icon: <MessageSquare className="w-4 h-4" />, title: "Insurance Job Reminders", detail: "Automated check-ins keep insurance claim jobs moving and reduce drop-off" },
    ]
  },
};

export function ProcessSection() {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  const steps = [
    {
      num: "01",
      icon: <Search className="w-6 h-6" />,
      title: "Identify",
      desc: "We analyze your workflow to find the most repetitive admin tasks draining your resources."
    },
    {
      num: "02",
      icon: <Settings className="w-6 h-6" />,
      title: "Customize",
      desc: "We build and customize the AI automation specifically for your business logic."
    },
    {
      num: "03",
      icon: <Activity className="w-6 h-6" />,
      title: "Automate",
      desc: "Calls, texts, scheduling, and follow-ups run completely on autopilot in the background."
    },
    {
      num: "04",
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Grow",
      desc: "Your team saves hours of time while your business captures more revenue seamlessly."
    }
  ];

  const industries = Object.keys(industryDetails);
  const detail = selectedIndustry ? industryDetails[selectedIndustry] : null;

  return (
    <section className="py-24 bg-gray-50 border-b border-border" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* How It Works */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-foreground mb-6">How Our System Works</h2>
          <p className="text-lg text-muted-foreground">
            We handle the heavy lifting of setup so you can start seeing results immediately.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32 relative">
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-border z-0"></div>

          {steps.map((step, i) => (
            <FadeIn key={i} delay={i * 0.1} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-gray-50 shadow-xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 group-hover:border-accent/20 transition-all duration-300">
                {step.icon}
              </div>
              <div className="text-accent font-black text-xl mb-2 opacity-50">{step.num}</div>
              <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
            </FadeIn>
          ))}
        </div>

        {/* Industries */}
        <div id="industries" className="bg-white rounded-3xl p-10 lg:p-16 shadow-xl border border-border">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-foreground mb-4">Built for Service-Based Businesses</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Click your industry below to see exactly how automation applies to your business.
            </p>
          </FadeIn>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {industries.map((ind, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <button
                  onClick={() => setSelectedIndustry(selectedIndustry === ind ? null : ind)}
                  className={`px-6 py-3 rounded-full font-semibold shadow-sm transition-all cursor-pointer border ${
                    selectedIndustry === ind
                      ? "bg-accent text-white border-accent shadow-md scale-105"
                      : "bg-gray-50 border-border text-foreground hover:shadow-md hover:border-accent/50 hover:text-accent hover:scale-105"
                  }`}
                >
                  {industryDetails[ind].emoji} {ind}
                </button>
              </FadeIn>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {detail && selectedIndustry && (
              <motion.div
                key={selectedIndustry}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-4 border border-accent/20 rounded-2xl bg-accent/5 p-8"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-foreground mb-2">{detail.headline}</h3>
                    <p className="text-muted-foreground max-w-2xl">{detail.description}</p>
                  </div>
                  <button
                    onClick={() => setSelectedIndustry(null)}
                    className="ml-4 mt-1 text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {detail.automations.map((automation, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-white rounded-xl border border-border shadow-sm">
                      <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 mt-0.5">
                        {automation.icon}
                      </div>
                      <div>
                        <div className="font-bold text-foreground text-sm mb-1">{automation.title}</div>
                        <div className="text-xs text-muted-foreground leading-relaxed">{automation.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-accent/10 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">Ready to see this for your {selectedIndustry.toLowerCase()}?</p>
                  <a
                    href="#cta"
                    onClick={() => setSelectedIndustry(null)}
                    className="px-5 py-2.5 rounded-full bg-accent text-white font-semibold text-sm hover:bg-accent/90 transition-colors shadow-sm"
                  >
                    Book a Demo →
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!selectedIndustry && (
            <p className="text-center text-sm text-muted-foreground mt-2">
              ↑ Select your industry above to see specific automation use cases
            </p>
          )}
        </div>

      </div>
    </section>
  );
}
