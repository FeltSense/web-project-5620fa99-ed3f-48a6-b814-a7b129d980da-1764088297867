'use client'

import Image from 'next/image'

export default function Testimonials() {
  const testimonials = [
    {
      name: "Victoria Ashford",
      role: "CEO, Ashford Ventures",
      image: "https://i.pravatar.cc/150?img=47",
      quote: "Luxe Estate Properties helped us find the perfect headquarters estate in Beverly Hills. Their attention to detail and understanding of luxury properties is unmatched. A truly exceptional experience from start to finish."
    },
    {
      name: "Marcus Chen",
      role: "Private Investor",
      image: "https://i.pravatar.cc/150?img=33",
      quote: "After working with several high-end agencies, Luxe Estate Properties stands apart. They secured our family's waterfront estate with discretion and professionalism that exceeded all expectations."
    },
    {
      name: "Isabella Laurent",
      role: "Fashion Designer",
      image: "https://i.pravatar.cc/150?img=38",
      quote: "From our first meeting to closing day, the team at Luxe Estate Properties provided white-glove service. They found us a stunning penthouse that perfectly reflects our lifestyle and aesthetic vision."
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Trusted by Discerning Clients
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover why luxury property buyers choose Luxe Estate Properties for their most important investments
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white shadow-lg border border-stone-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <svg className="w-10 h-10 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Quote Text */}
              <p className="text-slate-600 leading-relaxed mb-8 font-normal">
                "{testimonial.quote}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-stone-100">
                <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-lg">
                    {testimonial.name}
                  </h4>
                  <p className="text-slate-600 text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-block bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Begin Your Journey
          </a>
        </div>
      </div>
    </section>
  )
}
