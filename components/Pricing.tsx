'use client';

import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Exclusive Pre-Launch Opportunity
          </h2>
          <p className="text-lg leading-relaxed text-slate-600" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
            Secure your access to the most prestigious luxury properties before they hit the market. Limited availability for discerning buyers.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="rounded-2xl bg-white shadow-lg border border-stone-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            {/* Badge */}
            <div className="inline-block px-4 py-2 bg-amber-500 text-white text-sm font-semibold rounded-full mb-6" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
              Pre-Launch Exclusive
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900" style={{ fontFamily: 'Playfair Display, serif' }}>
                  $29
                </span>
                <span className="text-xl text-slate-600" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                  one-time
                </span>
              </div>
              <p className="text-slate-600" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                Lifetime access to exclusive property listings
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {[
                'Priority access to new luxury listings',
                'Personalized property recommendations',
                'Direct contact with elite agents',
                'Virtual property tours & 3D walkthroughs',
                'Market insights & investment analysis',
                'Exclusive off-market opportunities'
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-slate-600 leading-relaxed" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Stripe Button */}
            <button
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
              className="w-full py-4 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
            >
              Pre-Order Now - $29
            </button>

            {/* Trust Badge */}
            <p className="text-center text-sm text-slate-500 mt-6" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
              Secure payment powered by Stripe • 30-day money-back guarantee
            </p>
          </div>

          {/* Additional Info */}
          <div className="text-center mt-8">
            <p className="text-sm text-slate-600" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
              Join over 500+ luxury property buyers who trust <span className="font-semibold text-slate-900">Luxe Estate Properties</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
