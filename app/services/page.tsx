import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle, Mail, Calendar, MessageSquare, Briefcase, Target, Users } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

export default function Services() {
  const serviceTiers = [
    {
      name: 'Behind the Scenes',
      image: 'https://proxxy.com/wp-content/uploads/2023/01/bts-1.png',
      description: 'We work behind the scenes to remove barriers, so you gain up to 25% more time and focus on what matters…',
      features: [
        'Full communication coverage',
        'Implement time saving technology & best practice initiatives (i.e., Inbox Cleaning, Task Prioritization, Expenses, Thank You Program, Meeting Notes, Social Posts, Vision & Values, etc.)',
        'Access to Professional Service Providers (vetted SMB specialists)',
      ],
    },
    {
      name: 'Side-by-Side',
      image: 'https://proxxy.com/wp-content/uploads/2023/01/side-by-side-1.png',
      description: 'Introduced to your team, your Proxxy brings best practices, tools for both you and your team…',
      features: [
        'Behind the Scenes +',
        'Help improve your processes and/or lead and run initiatives',
        'Best Practice Initiatives (i.e., Objective Setting, Career Mapping, Staff Assessments, Stakeholder Surveys, Achievement Programs, Budget Management, Meeting Effectiveness, SIG Structures, etc.)',
      ],
    },
    {
      name: 'On Your Behalf',
      image: 'https://proxxy.com/wp-content/uploads/2023/01/on-behalf-1.png',
      description: 'Your Proxxy represents you in meetings and calls (so you can be in two places at once) and handles multiple initiatives for you with your team…',
      features: [
        'Side-by-Side +',
        'Lead and run initiatives',
        'Best Practice Initiatives (i.e., Career Mapping, Staff Assessments, Stakeholder Surveys, Achievement Programs, Budget Management, Meeting Effectiveness, SIG Structures, etc.)',
      ],
    },
    {
      name: 'Place and Replace',
      image: 'https://proxxy.com/wp-content/uploads/2023/01/place-replace-1.png',
      description: "You're ready for your Proxxy to be your full-time employee. They know your company, your people and you, they'll be a perfect fit. Hire them from Proxxy and continue to receive the Efficiency communication coverage you've come to rely upon.",
      features: [],
    },
  ];

  const initiatives = [
    {
      title: 'Communications',
      icon: MessageSquare,
      items: [
        'Calendar management',
        'Inbox management',
        'Voicemail',
        'LinkedIn',
      ],
    },
    {
      title: 'Planning',
      icon: Calendar,
      items: [
        'To Do list',
        'Day planning',
        'Travel arrangements',
      ],
    },
    {
      title: 'Administration',
      icon: Mail,
      items: [
        'CRM logging/updates',
        'File management',
        'Solution research',
        'Solution sourcing',
        'Reporting support',
        'Social monitoring',
      ],
    },
    {
      title: 'Company Growth',
      icon: Target,
      items: [
        'Company vision',
        'Goal setting',
        'Priority setting',
        'Initiative prioritization',
        'Initiative management',
        'Process improvement',
      ],
    },
    {
      title: 'Meeting Support',
      icon: Briefcase,
      items: [
        'Process implementation',
        'Agenda creation',
        'Note taking',
        'Initiative tracking',
        'Facilitation',
      ],
    },
    {
      title: 'Culture',
      icon: Users,
      items: [
        'Staff management tips',
        'Staff surveys',
        'Staff communication',
        'Training modules',
        'Goal setting',
        'Career mapping',
        'Staff recognition',
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-grow overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-[30vh] flex items-center justify-center bg-gradient-to-br from-[#3F51B5] via-[#5d6fd3] to-[#000051] text-white">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#000051]/80" />
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center pt-24 pb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-['Cormorant_Garamond']">
              What Does Proxxy Offer?
            </h1>
            <p className="text-lg lg:text-xl text-blue-100 max-w-3xl mx-auto">
              We have a full range of Proxxy services that will support an executive at any level.
            </p>
          </div>
        </section>

        {/* Service Tiers */}
        {serviceTiers.map((tier, index) => (
          <section
            key={index}
            className={`py-24 ${index % 2 === 0 ? 'bg-white' : 'bg-gradient-to-br from-gray-50 to-gray-100'}`}
          >
            <div className="container mx-auto px-6 lg:px-12">
              <div className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 font-['Cormorant_Garamond']">
                    {tier.name}
                  </h2>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    {tier.description}
                  </p>
                  {tier.features.length > 0 && (
                    <ul className="space-y-3">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#3F51B5] flex-shrink-0 mt-1" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#5d6fd3] to-[#3F51B5] text-white rounded-full font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 group"
                  >
                    Get Started
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
                <div className={`relative group ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="absolute -inset-4 bg-gradient-to-r from-[#5d6fd3] to-[#3F51B5] rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500" />
                  <Image
                    src={tier.image}
                    alt={tier.name}
                    width={600}
                    height={400}
                    className="relative rounded-2xl shadow-2xl w-full"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* Sample Initiatives */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-['Cormorant_Garamond']">
                Sample Initiatives
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Here are some of the initiatives we can and have completed for clients.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {initiatives.map((initiative, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-t-4 border-[#3F51B5]"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5d6fd3] to-[#3F51B5] flex items-center justify-center mb-6">
                    <initiative.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {initiative.title}
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    {initiative.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto text-center">
              <div className="relative">
                <div className="text-[#3F51B5] text-8xl font-['Cormorant_Garamond'] leading-none mb-4">"</div>
                <blockquote className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6 font-['Cormorant_Garamond'] leading-relaxed">
                  The Executive Multiplier is an executive's operational backbone. They perform administrative functions, develop processes, manage initiatives, connect departments, and help form the culture... They are the enabler.
                </blockquote>
                <cite className="text-lg text-gray-600 font-semibold not-italic">
                  – Urvi Bhandari, Chief of Staff AT&T Marketing
                </cite>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-[#1a237e] via-[#283593] to-[#0d1b5e] text-white">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-['Cormorant_Garamond']">
              Let's Make a Difference in Your Business Today
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Our Chiefs of Staff are ready to help you take your executives to the next level.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-[#3F51B5] rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              Get Started
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

