'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Mail, Phone, Send } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    company: '',
    email: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const steps = [
    {
      title: 'On-Boarding Session',
      description: 'Review existing tools and systems, set a meeting cadence, and define your executive preferences',
      image: 'https://proxxy.wpenginepowered.com/wp-content/uploads/2019/10/On-Boarding-Session-Proxxy.png',
    },
    {
      title: 'Proxxy Go-Forward Plan',
      description: 'Review and implement your customized Proxxy plan defined in the on-boarding session',
      image: 'https://proxxy.wpenginepowered.com/wp-content/uploads/2019/10/Proxxy-Go-Forward-Plan.png',
    },
    {
      title: 'See The Impact',
      description: 'Spend your time working on the business instead of in the business and watch your company grow',
      image: 'https://proxxy.wpenginepowered.com/wp-content/uploads/2019/10/See-The-Impact-Proxxy.png',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-grow overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center bg-gradient-to-br from-[#3F51B5] via-[#5d6fd3] to-[#000051] text-white">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920')] bg-cover bg-center opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3F51B5]/50 to-[#000051]" />
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center pt-24 pb-12">
            <h1 className="text-5xl lg:text-6xl font-bold mb-4 font-['Cormorant_Garamond']">
              Start Your Journey With Us
            </h1>
            <p className="text-2xl lg:text-3xl text-blue-100 mb-8">
              in just 3 simple steps!
            </p>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#CC9C2E] hover:bg-[#b88a26] text-white rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              Get Started
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
        </section>

        {/* Three Steps Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="mb-6 flex justify-center">
                    <Image
                      src={step.image}
                      alt={step.title}
                      width={128}
                      height={128}
                      className="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-500"
                      unoptimized
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Methods Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#5d6fd3] to-[#3F51B5] flex items-center justify-center mx-auto">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 font-['Cormorant_Garamond']">
                  Call Us
                </h3>
                <a
                  href="tel:8447769991"
                  className="block text-lg text-gray-600 hover:text-[#3F51B5] transition-colors duration-300"
                >
                  844.PROXXY1
                </a>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#5d6fd3] to-[#3F51B5] flex items-center justify-center mx-auto">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 font-['Cormorant_Garamond']">
                  Email Us
                </h3>
                <a
                  href="mailto:info@proxxy.com"
                  className="block text-lg text-gray-600 hover:text-[#3F51B5] transition-colors duration-300"
                >
                  info@proxxy.com
                </a>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#5d6fd3] to-[#3F51B5] flex items-center justify-center mx-auto">
                  <Send className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 font-['Cormorant_Garamond']">
                  Or Fill Out The Form
                </h3>
                <p className="text-[#CC9C2E] font-semibold">
                  We will get back with you within 24 hours!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact-form" className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-5 gap-16">
                {/* Contact Info */}
                <div className="lg:col-span-2 space-y-8">
                  <div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-6 font-['Cormorant_Garamond']">
                      Connect With Us
                    </h2>

                    <div className="space-y-4">
                      <a
                        href="tel:8447769991"
                        className="block text-gray-700 hover:text-[#3F51B5] transition-colors duration-300"
                      >
                        844.PROXXY1 (844.776.9991)
                      </a>
                      <a
                        href="mailto:info@proxxy.com"
                        className="block text-gray-700 hover:text-[#3F51B5] transition-colors duration-300"
                      >
                        info@proxxy.com
                      </a>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <a
                      href="https://proxxy.com/ambassador-program/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-gray-600 hover:text-[#3F51B5] transition-colors duration-300"
                    >
                      Join the Proxxy Ambassador Program
                    </a>
                    <a
                      href="https://proxxy.com/privacy-policy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-gray-600 hover:text-[#3F51B5] transition-colors duration-300"
                    >
                      Privacy Policy
                    </a>
                    <a
                      href="https://proxxy.com/SMS-Opt-In/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-gray-600 hover:text-[#3F51B5] transition-colors duration-300"
                    >
                      SMS Opt-In / Opt-Out
                    </a>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-3">
                  <div className="bg-white p-8 rounded-2xl shadow-lg">
                    <h3 className="text-3xl font-bold text-gray-900 mb-6 font-['Cormorant_Garamond']">
                      Let's Make A Difference In Your Business Today
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                          Name and Title
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3F51B5] focus:border-transparent transition-all duration-300"
                          placeholder="Name and Title"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-semibold text-gray-900 mb-2">
                          Business Name
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          required
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3F51B5] focus:border-transparent transition-all duration-300"
                          placeholder="Business Name"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3F51B5] focus:border-transparent transition-all duration-300"
                          placeholder="Email Address"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full px-8 py-4 bg-[#CC9C2E] hover:bg-[#b88a26] text-white rounded-full font-bold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 uppercase tracking-wider"
                      >
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#3F51B5] to-[#000051] rounded-3xl shadow-2xl p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 font-['Cormorant_Garamond']">
                  The Leader's List
                </h2>
                <p className="text-blue-100">
                  Sign up and get the latest SMB insights straight into your inbox.
                </p>
              </div>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-300"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-300"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-300"
                />
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-white text-[#3F51B5] rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

