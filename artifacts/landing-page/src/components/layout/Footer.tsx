export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 lg:py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="AutoFlow AI Logo" 
                className="w-8 h-8 object-contain brightness-0 invert"
              />
              <span className="font-display font-bold text-2xl tracking-tight">
                AutoFlow AI
              </span>
            </div>
            <p className="text-primary-foreground/70 max-w-sm mb-8">
              AI-powered call handling, scheduling, and workflow automation designed to help service businesses capture more revenue.
            </p>
            <div className="space-y-2">
              <p className="flex items-center gap-2 text-primary-foreground/80">
                <span className="font-semibold text-accent">E:</span> hello@autoflowai.com
              </p>
              <p className="flex items-center gap-2 text-primary-foreground/80">
                <span className="font-semibold text-accent">P:</span> (555) 123-4567
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-semibold text-lg mb-6 text-white">Platform</h4>
            <ul className="space-y-4">
              <li><a href="#solutions" className="text-primary-foreground/70 hover:text-white transition-colors">Solutions</a></li>
              <li><a href="#how-it-works" className="text-primary-foreground/70 hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#roi-calculator" className="text-primary-foreground/70 hover:text-white transition-colors">ROI Calculator</a></li>
              <li><a href="#industries" className="text-primary-foreground/70 hover:text-white transition-colors">Industries</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6 text-white">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-primary-foreground/70 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-primary-foreground/70 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#demo" className="text-primary-foreground/70 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>© {new Date().getFullYear()} AutoFlow AI. All rights reserved.</p>
          <p>Built for ambitious service businesses.</p>
        </div>
      </div>
    </footer>
  );
}
