import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-background to-secondary py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full border border-accent/20">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-sm font-medium">Strategic Wealth Management</span>
            </div>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight text-balance">
              Grow Your Wealth With Confidence
            </h1>
            <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto leading-relaxed text-balance">
              Expert investment strategies tailored to your financial goals. We manage over $5B in assets with a proven track record of consistent returns.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2">
              Start Investing
              <ArrowRight size={20} />
            </button>
            <button className="bg-secondary border border-border text-foreground px-8 py-4 rounded-lg font-semibold hover:bg-muted transition">
              Learn More
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 pt-12 border-t border-border">
            <div className="space-y-2">
              <p className="text-2xl md:text-3xl font-bold text-primary">$5B+</p>
              <p className="text-sm text-muted">Assets Under Management</p>
            </div>
            <div className="space-y-2">
              <p className="text-2xl md:text-3xl font-bold text-primary">98%</p>
              <p className="text-sm text-muted">Client Satisfaction</p>
            </div>
            <div className="space-y-2">
              <p className="text-2xl md:text-3xl font-bold text-primary">20+</p>
              <p className="text-sm text-muted">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
