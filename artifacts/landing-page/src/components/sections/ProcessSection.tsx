import { FadeIn } from "../ui/fade-in";
import { Search, Settings, Activity, TrendingUp } from "lucide-react";

export function ProcessSection() {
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

  const industries = [
    "Dental Offices", "Chiropractic Clinics", "Contractors & HVAC", 
    "Medical Offices", "Legal Practices", "Home Services", 
    "Salons & Spas", "Local Professional Services"
  ];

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
              Our system is customizable to fit the unique scheduling and communication needs of almost any local or service business.
            </p>
          </FadeIn>
          
          <div className="flex flex-wrap justify-center gap-4">
            {industries.map((ind, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="px-6 py-3 rounded-full bg-gray-50 border border-border font-semibold text-foreground shadow-sm hover:shadow-md hover:border-accent/50 hover:text-accent transition-all cursor-default">
                  {ind}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
