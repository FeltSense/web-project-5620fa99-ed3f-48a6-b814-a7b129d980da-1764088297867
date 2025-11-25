import React from 'react';
import { Home, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Properties', href: '#properties' },
    { name: 'About Us', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' }
  ];

  const services = [
    { name: 'Luxury Homes', href: '#services' },
    { name: 'Investment Properties', href: '#services' },
    { name: 'Property Management', href: '#services' },
    { name: 'Market Analysis', href: '#services' }
  ];

  const resources = [
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Privacy Policy', href: '#privacy' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ];

  const contactInfo = [
    { icon: Phone, text: '+1 (555) 123-4567' },
    { icon: Mail, text: 'info@luxeestateproperties.com' },
    { icon: MapPin, text: '123 Park Avenue, New York, NY 10001' }
  ];

  return (
    <footer className="bg-slate-950 text-white relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 via-slate-950 to-slate-900/50 pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand Column - Spans 4 columns */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold tracking-tight text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Luxe Estate Properties
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed mb-6" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                Curating extraordinary living experiences for discerning clients. Where luxury meets legacy in the world's most prestigious addresses.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-slate-800/50 hover:bg-amber-500 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links - Spans 2 columns */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-white mb-6 tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-amber-500 transition-colors duration-300 inline-block hover:translate-x-1 transform"
                      style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services - Spans 2 columns */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-white mb-6 tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                Services
              </h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a
                      href={service.href}
                      className="text-slate-400 hover:text-amber-500 transition-colors duration-300 inline-block hover:translate-x-1 transform"
                      style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources - Spans 2 columns */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-white mb-6 tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                Resources
              </h3>
              <ul className="space-y-3">
                {resources.map((resource, index) => (
                  <li key={index}>
                    <a
                      href={resource.href}
                      className="text-slate-400 hover:text-amber-500 transition-colors duration-300 inline-block hover:translate-x-1 transform"
                      style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                    >
                      {resource.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info - Spans 2 columns */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-white mb-6 tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
                Contact
              </h3>
              <ul className="space-y-4">
                {contactInfo.map((info, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <info.icon className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-400 text-sm leading-relaxed" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      {info.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800"></div>

        {/* Bottom Bar */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
              © {new Date().getFullYear()} Luxe Estate Properties. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#privacy"
                className="text-slate-500 hover:text-amber-500 text-sm transition-colors duration-300"
                style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="text-slate-500 hover:text-amber-500 text-sm transition-colors duration-300"
                style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
              >
                Terms of Service
              </a>
              <a
                href="#cookies"
                className="text-slate-500 hover:text-amber-500 text-sm transition-colors duration-300"
                style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50"></div>
    </footer>
  );
}
