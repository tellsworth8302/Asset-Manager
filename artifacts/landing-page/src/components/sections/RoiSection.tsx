import { useState } from "react";
import { FadeIn } from "../ui/fade-in";
import { XCircle, CheckCircle2, TrendingUp } from "lucide-react";

export function RoiSection() {
  // Calculator State
  const [calls, setCalls] = useState(10);
  const [value, setValue] = useState(500);
  const [hours, setHours] = useState(20);

  // Calculations
  const missedRevenue = calls * value * 4 * 0.25; // 25% close rate assumption
  const adminCost = hours * 25 * 4; // $25/hr
  const totalOpportunity = missedRevenue + adminCost;

  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden" id="roi-calculator">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Comparison Part */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold mb-6">The Cost of Doing Nothing Is Higher Than You Think</h2>
          <p className="text-lg text-primary-foreground/70">
            Compare the old way of doing things with an automated, AI-driven process.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <FadeIn delay={0.1}>
            <div className="bg-red-950/20 border border-red-500/20 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-red-400 mb-6 flex items-center gap-2">
                <XCircle className="w-6 h-6" /> Manual Process
              </h3>
              <ul className="space-y-4">
                {[
                  "Missed calls turn into lost leads",
                  "Staff gets overloaded with routine tasks",
                  "Slower response times hurt close rates",
                  "Inconsistent follow-ups let revenue slip",
                  "More payroll pressure to handle volume"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-primary-foreground/80">
                    <XCircle className="w-5 h-5 text-red-500/50 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-accent/10 border border-accent/30 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <TrendingUp className="w-32 h-32 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-accent mb-6 flex items-center gap-2 relative z-10">
                <CheckCircle2 className="w-6 h-6" /> Automated Process
              </h3>
              <ul className="space-y-4 relative z-10">
                {[
                  "Faster lead response (under 2 minutes)",
                  "More booked appointments 24/7",
                  "Lower administrative burden",
                  "Higher customer retention & satisfaction",
                  "Improved revenue capture without extra hiring"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-primary-foreground/90">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 bg-black/20 rounded-xl p-4 border border-white/10 relative z-10">
                <p className="text-sm font-semibold text-accent mb-2 uppercase tracking-wider">Example Monthly Impact</p>
                <p className="text-sm text-primary-foreground/80">
                  10 missed leads recovered, 6 extra appointments booked, 40+ admin hours saved.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Calculator Part */}
        <FadeIn delay={0.3} className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl text-foreground">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <h3 className="text-3xl font-extrabold mb-8">Calculate Your Revenue Opportunity</h3>
              
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="font-semibold text-sm">Missed calls per week</label>
                    <span className="font-bold text-accent">{calls}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" max="50" 
                    value={calls} 
                    onChange={(e) => setCalls(parseInt(e.target.value))}
                  />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="font-semibold text-sm">Average job/appointment value</label>
                    <span className="font-bold text-accent">${value.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="50" max="5000" step="50"
                    value={value} 
                    onChange={(e) => setValue(parseInt(e.target.value))}
                  />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="font-semibold text-sm">Hours spent on admin per week</label>
                    <span className="font-bold text-accent">{hours} hrs</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" max="80" 
                    value={hours} 
                    onChange={(e) => setHours(parseInt(e.target.value))}
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-border">
              <h4 className="font-semibold text-muted-foreground mb-6 uppercase tracking-wider text-sm">Monthly Impact Projection</h4>
              
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Recovered Revenue (Assuming 25% close rate)</p>
                  <p className="text-3xl font-bold text-foreground">${missedRevenue.toLocaleString()}</p>
                </div>
                
                <div className="w-full h-px bg-border"></div>
                
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Admin Cost Savings (At $25/hr)</p>
                  <p className="text-3xl font-bold text-foreground">${adminCost.toLocaleString()}</p>
                </div>
                
                <div className="w-full h-px bg-border"></div>
                
                <div className="bg-accent/10 p-4 rounded-xl border border-accent/20">
                  <p className="text-sm font-semibold text-accent mb-1">Total Monthly Opportunity</p>
                  <p className="text-4xl font-extrabold text-primary">${totalOpportunity.toLocaleString()}</p>
                </div>
              </div>

              <a
                href="#demo"
                className="mt-8 w-full block text-center py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:bg-primary/90 transition-all hover:-translate-y-0.5"
              >
                Start Capturing This Revenue
              </a>
            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  );
}
