'use client';

import { Home, Key, TrendingUp, Award } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Home,
      title: "Luxury Property Curation",
      description: "Access an exclusive portfolio of the world's most prestigious estates, penthouses, and waterfront properties, meticulously selected for discerning buyers.",
      color: "from-amber-500/10 to-amber-600/5"
    },
    {
      icon: Key,
      title: "White-Glove Concierge",
      description: "From private viewings to seamless transactions, our dedicated team provides personalized service throughout your entire property acquisition journey.",
      color: "from-slate-800/10 to-slate-900/5"
    },
    {
      icon: TrendingUp,
      title: "Investment Advisory",
      description: "Strategic market insights and portfolio optimization for luxury real estate investments that preserve and grow generational wealth.",
      color: "from-amber-500/10 to-amber-600/5"
    },
    {
      icon: Award,
      title: "Global Network Access",
      description: "Leverage our worldwide connections to unlock off-market opportunities and premier properties before they reach the public market.",
      color: "from-slate-800/10 to-slate-900/5"
    }
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Unparalleled Service Excellence
          </h2>
          <p className="text-lg leading-relaxed text-slate-600" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
            Every detail refined to exceed the expectations of the world's most sophisticated property buyers.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group rounded-2xl bg-white shadow-lg border border-stone-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <Icon className="w-8 h-8 text-slate-800" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {service.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed mb-6" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="inline-flex items-center text-slate-800 font-semibold hover:text-amber-500 transition-colors duration-300"
                  style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                >
                  Inquire Now
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-block bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
            style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
          >
            Schedule a Private Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
