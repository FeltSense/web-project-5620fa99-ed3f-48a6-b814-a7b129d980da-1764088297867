'use client';

import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Phone, Mail, MapPin } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    const formObject: any = {};
    formData.forEach((value, key) => { formObject[key] = value; });
    try {
      const response = await fetch('https://deep-api-server-2moiw.kinsta.app/api/form_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_data: formObject,
          form_id: 'contact_form',
          project_id: '5620fa99-ed3f-48a6-b814-a7b129d980da',
          founder_id: '',
          submitted_at: new Date().toISOString()
        })
      });
      if (!response.ok) throw new Error('Failed');
      setStatus('success');
    } catch (error) { setStatus('error'); }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Begin Your Journey
          </h2>
          <p className="text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
            Connect with our luxury property specialists to discover your perfect estate
          </p>
        </div>

        {/* Split Layout: Contact Info + Form */}
        <div className="grid lg:grid-cols-5 gap-8 md:gap-12">
          {/* Left Side: Contact Information */}
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-2xl bg-slate-900 shadow-lg border border-slate-800 p-8 md:p-10">
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
                Luxe Estate Properties
              </h3>
              
              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-amber-500 mb-1" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      Phone
                    </p>
                    <p className="text-white leading-relaxed" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      +1 (555) 123-4567
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-amber-500 mb-1" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      Email
                    </p>
                    <p className="text-white leading-relaxed" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      contact@luxeestate.com
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shadow-lg">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-amber-500 mb-1" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      Office
                    </p>
                    <p className="text-white leading-relaxed" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      Madison Avenue<br />New York, NY 10022
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Element */}
              <div className="mt-10 pt-8 border-t border-slate-800">
                <p className="text-sm text-slate-400 leading-relaxed" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                  Our team is available Monday through Saturday, 9 AM to 7 PM EST to assist with your luxury property needs.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white shadow-lg border border-stone-100 p-8 md:p-10">
              {status === 'success' ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-6">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Message Received
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-8" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                    Thank you for contacting Luxe Estate Properties. One of our specialists will reach out to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
                    style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      disabled={status === 'loading'}
                      className="w-full rounded-xl border-stone-200 focus:border-slate-500 focus:ring-slate-500 py-4 px-5 text-slate-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                      placeholder="John Smith"
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      disabled={status === 'loading'}
                      className="w-full rounded-xl border-stone-200 focus:border-slate-500 focus:ring-slate-500 py-4 px-5 text-slate-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      disabled={status === 'loading'}
                      className="w-full rounded-xl border-stone-200 focus:border-slate-500 focus:ring-slate-500 py-4 px-5 text-slate-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      disabled={status === 'loading'}
                      className="w-full rounded-xl border-stone-200 focus:border-slate-500 focus:ring-slate-500 py-4 px-5 text-slate-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                      style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                      placeholder="Tell us about your dream property..."
                    />
                  </div>

                  {/* Error Message */}
                  {status === 'error' && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                      <p className="text-sm text-red-600" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                        Something went wrong. Please try again or contact us directly.
                      </p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    style={{ fontFamily: 'Source Sans Pro, sans-serif' }}
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-xs text-slate-500 text-center leading-relaxed" style={{ fontFamily: 'Source Sans Pro, sans-serif' }}>
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
