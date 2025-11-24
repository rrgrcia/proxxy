import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Mail } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

export default function Leaders() {
  const leaders = [
    {
      name: 'Bryon Morrison',
      photo: 'https://proxxy.com/wp-content/uploads/2023/01/Bryon-Morrison-Proxxy-Leader-1.png',
      description: 'A visionary leader, entrepreneur, founder, advisor and practitioner. Bryon has created and successfully exited two startups, developed a successful consultancy and ran agencies for Omnicom. In addition to leading, he currently serves on the board of three companies and teaches at SMU.',
      email: 'bryon.morrison@yourproxxy.com',
    },
    {
      name: 'Tony Amador',
      photo: 'https://proxxy.com/wp-content/uploads/2023/01/Tony-Amador-Proxxy-Leader-1.png',
      description: 'An accomplished leader recognized for building and growing revenues and relationships. Tony has served in several C-Suite roles at large service firms and has worked with clients that span all sizes. He is the epitome of a servant leader and will educate and mentor Proxxy\'s future servant leaders.',
      email: 'tony.amador@yourproxxy.com',
    },
    {
      name: 'Logan Speights',
      photo: 'https://proxxy.com/wp-content/uploads/2023/01/Logan-Speights-Proxxy-Leader-1.png',
      description: 'A builder at his core, he has founded multiple businesses, experiencing successful exits. Logan is an accomplished IT consultant, entrepreneur, and technologist. In addition to leading our technology efforts and intellectual property, Logan is a mentor and advisor to startups in Fort Worth.',
      email: 'logan.speights@yourproxxy.com',
    },
  ];

  const teams = [
    {
      title: 'Executive Multiplier',
      description: 'Details coming soon.',
    },
    {
      title: 'Foundational Support',
      description: 'Details coming soon.',
    },
    {
      title: 'Data Analyst',
      description: 'Details coming soon.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-grow overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-[30vh] flex items-center justify-center bg-gradient-to-br from-[#3F51B5] via-[#5d6fd3] to-[#000051] text-white">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#000051]/80" />
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center pt-24 pb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-['Cormorant_Garamond']">
              Who are we?
            </h1>
            <div className="text-lg lg:text-xl text-blue-100 max-w-3xl mx-auto space-y-1">
              <p>We are entrepreneurs</p>
              <p>We understand entrepreneurs</p>
              <p>We enable entrepreneurs</p>
            </div>
          </div>
        </section>

        {/* Leaders Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="space-y-24">
              {leaders.map((leader, index) => (
                <div
                  key={index}
                  className={`grid lg:grid-cols-2 gap-16 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="relative group">
                      <div className="absolute -inset-4 bg-gradient-to-r from-[#5d6fd3] to-[#3F51B5] rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500" />
                      <Image
                        src={leader.photo}
                        alt={leader.name}
                        width={600}
                        height={400}
                        className="relative rounded-2xl shadow-2xl w-full"
                        unoptimized
                      />
                    </div>
                  </div>
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 font-['Cormorant_Garamond']">
                      {leader.name}
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed">
                      {leader.description}
                    </p>
                    <a
                      href={`mailto:${leader.email}`}
                      className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#5d6fd3] to-[#3F51B5] text-white rounded-full font-bold hover:shadow-xl hover:scale-105 transition-all duration-300 group"
                    >
                      <Mail className="w-5 h-5" />
                      Contact {leader.name.split(' ')[0]}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Teams & Open Roles Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 font-['Cormorant_Garamond']">
                Teams & Open Roles
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {teams.map((team, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#3F51B5] to-[#000051] p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <h3 className="text-2xl font-bold text-white mb-4">{team.title}</h3>
                  <p className="text-white/80">{team.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Office Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-['Cormorant_Garamond']">
                Our Office is Your Office…Literally
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We are 100% remote. While we do meet in person occasionally, we leverage the power of technology to have the same, if not better, communication from anywhere in the world.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                'https://proxxy.com/wp-content/uploads/2019/10/office-1.jpg',
                'https://proxxy.com/wp-content/uploads/2019/10/office-2.jpg',
                'https://proxxy.com/wp-content/uploads/2019/10/office-3.jpg',
              ].map((image, index) => (
                <div key={index} className="relative group">
                  <div className="absolute -inset-2 bg-gradient-to-r from-[#5d6fd3] to-[#3F51B5] rounded-2xl opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500" />
                  <Image
                    src={image}
                    alt={`Office ${index + 1}`}
                    width={400}
                    height={300}
                    className="relative rounded-xl shadow-lg w-full"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-[#1a237e] via-[#283593] to-[#0d1b5e] text-white">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-['Cormorant_Garamond']">
              Ready to meet your Executive Multiplier?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how our team can support your leadership journey.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-[#3F51B5] rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
            >
              Get in Touch
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

