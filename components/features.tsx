import { Check } from 'lucide-react';

export default function Features() {
  const features = [
    'Professional portfolio management',
    'Real-time market analysis and insights',
    'Dedicated account managers',
    'Transparent fee structure',
    'Advanced security and compliance',
    'Multi-channel access platform',
    'Quarterly performance reports',
    'Tax optimization strategies',
  ];

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-5xl font-bold text-primary">
                Why Choose Skatenne?
              </h2>
              <p className="text-lg text-muted">
                Industry-leading expertise combined with personalized service and cutting-edge technology.
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-3 pt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="mt-1">
                    <Check size={20} className="text-accent" />
                  </div>
                  <p className="text-foreground">{feature}</p>
                </div>
              ))}
            </div>

            <button className="mt-8 bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Get Started Today
            </button>
          </div>

          {/* Right Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-secondary border border-border rounded-xl p-6 text-center space-y-3">
              <p className="text-3xl md:text-4xl font-bold text-accent">12.5%</p>
              <p className="text-sm text-muted">Average Annual Return</p>
            </div>
            <div className="bg-secondary border border-border rounded-xl p-6 text-center space-y-3">
              <p className="text-3xl md:text-4xl font-bold text-accent">5,000+</p>
              <p className="text-sm text-muted">Active Clients</p>
            </div>
            <div className="bg-secondary border border-border rounded-xl p-6 text-center space-y-3">
              <p className="text-3xl md:text-4xl font-bold text-accent">$50K</p>
              <p className="text-sm text-muted">Minimum Investment</p>
            </div>
            <div className="bg-secondary border border-border rounded-xl p-6 text-center space-y-3">
              <p className="text-3xl md:text-4xl font-bold text-accent">1.2%</p>
              <p className="text-sm text-muted">Average Fee</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
