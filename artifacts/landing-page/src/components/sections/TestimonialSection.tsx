import { FadeIn, staggerContainer, staggerItem } from "../ui/fade-in";
import { Star, ShieldCheck, Zap, Maximize, Clock4 } from "lucide-react";
import { motion } from "framer-motion";

export function TestimonialSection() {
  const values = [
    { icon: <ShieldCheck className="w-5 h-5 text-accent" />, text: "Every missed call is a missed opportunity." },
    { icon: <Zap className="w-5 h-5 text-accent" />, text: "Every delayed response lowers close rates." },
    { icon: <Clock4 className="w-5 h-5 text-accent" />, text: "Every repetitive task steals time." },
    { icon: <Maximize className="w-5 h-5 text-accent" />, text: "Automation gives you the leverage of a bigger team." }
  ];

  const testimonials = [
    {
      quote: "We were losing leads every week from missed calls. Since implementing this system, we've recovered thousands in revenue and our front desk is no longer overwhelmed.",
      name: "Sarah M.",
      title: "Dental Office Manager",
      image: "avatar-1.png"
    },
    {
      quote: "The automated follow-up system alone paid for itself in the first month. We book more appointments now with less staff stress.",
      name: "Mike R.",
      title: "Chiropractic Practice Owner",
      image: "avatar-2.png"
    },
    {
      quote: "I didn't realize how much time my team was wasting on scheduling and reminders until it was all automated. They focus on patients now, not phones.",
      name: "Jennifer L.",
      title: "Medical Office Administrator",
      image: "avatar-3.png"
    }
  ];

  return (
    <section className="py-24 bg-background" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Value Prop */}
        <FadeIn className="bg-primary rounded-3xl p-10 lg:p-16 mb-24 text-center">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-primary-foreground mb-10">
            More Than Time Savings — This Is <span className="text-accent">Revenue Protection</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {values.map((v, i) => (
              <div key={i} className="bg-black/20 border border-white/10 rounded-xl p-6">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
                  {v.icon}
                </div>
                <p className="text-primary-foreground font-medium">{v.text}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Testimonials */}
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-foreground mb-4">What Business Owners Are Saying</h2>
          <p className="text-lg text-muted-foreground">Real results from real service businesses.</p>
        </FadeIn>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((test, i) => (
            <motion.div key={i} variants={staggerItem} className="bg-white border border-border rounded-2xl p-8 shadow-lg shadow-black/5 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-foreground text-lg leading-relaxed mb-8 italic">"{test.quote}"</p>
              </div>
              <div className="flex items-center gap-4 border-t border-border pt-6 mt-auto">
                <img 
                  src={`${import.meta.env.BASE_URL}images/${test.image}`} 
                  alt={test.name} 
                  className="w-12 h-12 rounded-full object-cover border border-border"
                />
                <div>
                  <h4 className="font-bold text-foreground">{test.name}</h4>
                  <p className="text-sm text-muted-foreground">{test.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
