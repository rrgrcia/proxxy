import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, TrendingUp, Users, CheckCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

export default function Home() {
  const benefits = [
    'Manage all communications and repetitive functions at once',
    'Prioritize and drive strategic, cross-functional programs to completion',
    'Get unbiased counsel and best practices designed for your growth stage',
    'Receive unlimited support with low flat rates and avoid long-term contracts',
  ];

  const services = [
    {
      title: 'Administrative Coverage',
      description: 'Shut off at night knowing everything is being managed, then return to a planned day the next morning.',
      icon: Clock,
    },
    {
      title: 'Personal Efficiency',
      description: 'A trained expert takes your tedious tasks, gives you back time and consistently introduces new initiatives.',
      icon: TrendingUp,
    },
    {
      title: 'Operational & Cultural Impact',
      description: 'Your Executive Multiplier brings a series of effective, proven practices to you as a way to grow your organization.',
      icon: Users,
    },
    {
      title: 'Proxxy Representation',
      description: 'Once your time and organization are optimized, your Executive Multiplier can even represent you in meetings.',
      icon: CheckCircle,
    },
  ];

  const testimonials = [
    {
      quote: 'Proxxy is a game changer! My Executive Multiplier brought tools and processes that have made me and our teams more effective and efficient.',
      author: 'CEO, Software Engineering Firm',
    },
    {
      quote: "I'm using all the hours Proxxy gives me back to be productive.",
      author: 'CEO',
    },
    {
      quote: 'The combination of having you handling things and me turning off email notifications is so freeing and has allowed me to focus.',
      author: 'CEO',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-grow overflow-hidden">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#3F51B5] via-[#5d6fd3] to-[#000051] text-white">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920')] bg-cover bg-center opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3F51B5]/50 to-[#000051]" />
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10 pt-24 pb-12">
            <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">Executive Multiplier</span>
                </h1>
                <h3 className="text-2xl lg:text-3xl font-light text-blue-100">
                  Get 8.3 hours of your time back each week!
                </h3>
              </div>

              <ul className="space-y-4 text-left max-w-2xl mx-auto">
                {benefits.map((benefit, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 opacity-0 animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                  >
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5 text-blue-200" />
                    <span className="text-white/90">{benefit}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#3F51B5] rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            </div>
          </div>
        </section>

        {/* Letting Leaders Lead Section */}
        <section className="py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920')] bg-cover bg-center opacity-5" />
          <div className="container mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="lg:col-span-1" />
              <div className="space-y-6">
                <h2 className="text-4xl lg:text-5xl font-bold font-['Cormorant_Garamond']">
                  Letting Leaders Lead
                </h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    You are an executive in a fast-paced environment, doing well in your role, but you have another gear. You feel stretched between clients, employees, family, prospects, friends.
                  </p>
                  <p>
                    You have great staff, but you want to help them find another gear, too. If you had another hour every day, you would be unstoppable.
                  </p>
                  <p className="text-2xl font-bold text-white mt-8">
                    That is where an Executive Multiplier comes in.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-['Cormorant_Garamond']">
                Your Executive Multiplier delivers...
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="group relative p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#5d6fd3] to-[#3F51B5] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5d6fd3] to-[#3F51B5] flex items-center justify-center mb-6 group-hover:bg-white transition-all duration-500">
                      <service.icon className="w-8 h-8 text-white group-hover:text-black transition-colors duration-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-white transition-colors duration-500">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-white/90 transition-colors duration-500 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#5d6fd3] to-[#3F51B5] text-white rounded-full font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 group"
              >
                Learn More About Our Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 font-['Cormorant_Garamond']">
                What Our Clients Say
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="text-[#3F51B5] text-5xl mb-4 font-['Cormorant_Garamond']">"</div>
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    {testimonial.quote}
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    — {testimonial.author}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-[#1a237e] via-[#283593] to-[#0d1b5e] text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920')] bg-cover bg-center opacity-10" />
          <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-['Cormorant_Garamond']">
              Ready To Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Our Chiefs of Staff are ready to help you take your executives to the next level.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-[#3F51B5] rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              Let's Go
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

