import { useState } from "react";
import { FadeIn } from "../ui/fade-in";
import { Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function CtaSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast({
        title: "Request Received!",
        description: "We'll be in touch shortly to schedule your demo.",
      });
    }, 1000);
  };

  return (
    <section className="py-24 bg-gray-50 border-t border-border" id="demo">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="bg-white rounded-3xl p-8 lg:p-14 shadow-2xl border border-border relative overflow-hidden text-center">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl font-extrabold text-foreground mb-4">
              See How Much Revenue Your Business Could Be Missing
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Book a quick demo and discover which repetitive tasks you can automate first for the fastest ROI. No pressure, just a 20-minute strategy call.
            </p>

            {isSuccess ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 flex flex-col items-center animate-in fade-in zoom-in duration-300">
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                <h3 className="text-2xl font-bold text-green-900 mb-2">You're on the list!</h3>
                <p className="text-green-800">Check your email for next steps to book your demo slot.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="text-left space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">First Name</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="John"
                      className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Last Name</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="Doe"
                      className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Work Email</label>
                  <input 
                    required 
                    type="email" 
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Company Type</label>
                  <select 
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all bg-white"
                  >
                    <option value="" disabled selected>Select an industry...</option>
                    <option value="dental">Dental / Medical</option>
                    <option value="contractor">Contractor / HVAC</option>
                    <option value="legal">Legal Office</option>
                    <option value="salon">Salon / Spa</option>
                    <option value="other">Other Service Business</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-4 flex items-center justify-center gap-2 py-4 rounded-xl bg-accent text-white font-bold text-lg shadow-lg shadow-accent/25 hover:shadow-xl hover:bg-accent/90 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:transform-none"
                >
                  {isSubmitting ? "Submitting..." : "Schedule My Demo"}
                  {!isSubmitting && <Send className="w-5 h-5" />}
                </button>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
