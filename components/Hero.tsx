import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"
          alt="Luxury Estate"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-800/90 to-slate-900/95"></div>
      </div>

      {/* Subtle Accent Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="text-left space-y-8">
            {/* Eyebrow */}
            <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-5 py-2">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="text-amber-500 text-sm font-semibold tracking-wide" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                EXCLUSIVE LUXURY ESTATES
              </span>
            </div>

            {/* Headline */}
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Where Prestige
              <span className="block mt-2">
                Meets 
                <span className="text-amber-500"> Perfection</span>
              </span>
            </h1>

            {/* Subheadline */}
            <p 
              className="text-xl md:text-2xl font-normal leading-relaxed text-slate-300 max-w-2xl"
              style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
            >
              Discover exceptional properties curated for the most discerning buyers. Your dream estate awaits in the world's most coveted locations.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#properties"
                className="bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl text-center border border-amber-500/20"
                style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
              >
                Explore Properties
              </a>
              <a
                href="#contact"
                className="border-2 border-white/20 text-white hover:bg-white hover:text-slate-900 rounded-xl px-8 py-4 transition-all duration-300 font-semibold backdrop-blur-sm text-center"
                style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
              >
                Schedule Viewing
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div>
                <div 
                  className="text-3xl md:text-4xl font-bold text-amber-500"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  $2.5B+
                </div>
                <div 
                  className="text-sm text-slate-400 mt-1"
                  style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                >
                  Portfolio Value
                </div>
              </div>
              <div>
                <div 
                  className="text-3xl md:text-4xl font-bold text-amber-500"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  350+
                </div>
                <div 
                  className="text-sm text-slate-400 mt-1"
                  style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                >
                  Estates Sold
                </div>
              </div>
              <div>
                <div 
                  className="text-3xl md:text-4xl font-bold text-amber-500"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  98%
                </div>
                <div 
                  className="text-sm text-slate-400 mt-1"
                  style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                >
                  Client Satisfaction
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Featured Property Card */}
          <div className="hidden lg:block">
            <div className="rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-6 shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-80 rounded-xl overflow-hidden mb-6">
                <Image
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
                  alt="Featured Luxury Property"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-amber-500 text-white px-4 py-2 rounded-lg font-semibold text-sm">
                  Featured
                </div>
              </div>
              <div className="space-y-3">
                <h3 
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Beverly Hills Villa
                </h3>
                <p 
                  className="text-slate-300 font-normal leading-relaxed"
                  style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                >
                  Magnificent 12,000 sq ft estate with panoramic views
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span 
                    className="text-3xl font-bold text-amber-500"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    $24.5M
                  </span>
                  <a
                    href="#properties"
                    className="text-white hover:text-amber-500 font-semibold transition-colors duration-300"
                    style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                  >
                    View Details →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <a href="#services" className="flex flex-col items-center space-y-2 group">
          <span 
            className="text-slate-400 text-sm font-normal"
            style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
          >
            Scroll to explore
          </span>
          <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex items-start justify-center p-2 group-hover:border-amber-500 transition-colors duration-300">
            <div className="w-1 h-2 bg-slate-400 rounded-full animate-bounce group-hover:bg-amber-500"></div>
          </div>
        </a>
      </div>
    </section>
  )
}
