import { TrendingUp, PieChart, Zap, Shield } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: TrendingUp,
      title: 'Portfolio Management',
      description: 'Customized investment strategies designed to align with your financial objectives and risk tolerance.',
    },
    {
      icon: PieChart,
      title: 'Wealth Planning',
      description: 'Comprehensive financial planning covering retirement, tax optimization, and estate planning.',
    },
    {
      icon: Zap,
      title: 'Alternative Investments',
      description: 'Access to exclusive opportunities in private equity, real estate, and alternative assets.',
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Proactive strategies to protect and preserve your wealth through market volatility.',
    },
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-primary">Our Services</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Comprehensive investment solutions tailored to your unique needs and goals
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-background border border-border rounded-xl p-8 hover:border-accent/50 transition group"
              >
                <div className="mb-6">
                  <div className="inline-flex p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition">
                    <Icon size={28} className="text-accent" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">{service.title}</h3>
                <p className="text-muted leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
