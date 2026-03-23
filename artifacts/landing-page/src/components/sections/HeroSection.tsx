import { FadeIn } from "../ui/fade-in";
import { ArrowRight, PlayCircle } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <div className="max-w-2xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent font-medium text-sm mb-6 border border-accent/20">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Stop losing money to missed calls
              </div>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.1] mb-6 text-balance">
                Automate the <span className="text-gradient">Repetitive Work</span> That Costs Your Business Money
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <p className="text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
                AI-powered call handling, scheduling, follow-up, reminders, and workflow automation designed to help service businesses save time, reduce admin costs, and capture more revenue.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-accent text-white font-semibold text-lg shadow-lg shadow-accent/30 hover:shadow-xl hover:bg-accent/90 hover:-translate-y-0.5 transition-all duration-200"
              >
                Book a Demo
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-foreground border-2 border-border font-semibold text-lg shadow-sm hover:border-border/80 hover:bg-gray-50 transition-all duration-200"
              >
                <PlayCircle className="w-5 h-5 text-muted-foreground" />
                See How It Works
              </a>
            </FadeIn>
            
            <FadeIn delay={0.4}>
              <p className="text-sm font-medium text-muted-foreground border-l-2 border-accent pl-4">
                Capture more calls. Book more appointments.<br/>
                Reduce repetitive admin work. Grow without adding payroll.
              </p>
            </FadeIn>
          </div>

          <FadeIn direction="left" delay={0.2} className="relative px-8">
            <div className="relative rounded-2xl shadow-2xl shadow-primary/10 border border-border/50 bg-white p-2">
              <img
                src={`${import.meta.env.BASE_URL}images/hero-dashboard.png`}
                alt="AI Automation Dashboard"
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
            {/* Floating element 1 */}
            <div className="absolute left-0 top-1/4 bg-white p-4 rounded-xl shadow-xl border border-border animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground whitespace-nowrap">Appointment Booked</p>
                  <p className="text-xs text-muted-foreground whitespace-nowrap">via AI Receptionist</p>
                </div>
              </div>
            </div>
            {/* Floating element 2 */}
            <div className="absolute right-0 bottom-1/4 bg-white p-4 rounded-xl shadow-xl border border-border animate-bounce" style={{ animationDuration: '5s', animationDelay: '1s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground whitespace-nowrap">Lead Followed Up</p>
                  <p className="text-xs text-muted-foreground whitespace-nowrap">Instantly</p>
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
