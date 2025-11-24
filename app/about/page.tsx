import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

export default function About() {
  const challenges = [
    'Faces extraordinary time constraints navigating growth',
    'Values a strong culture and invests in their team',
    'Cannot afford flawed or lengthy hiring processes',
    'Is exponentially more valuable when properly supported',
    "Doesn't get professionally trained support like F500 executives",
  ];

  const workforce = [
    'Are stay at home Moms/Dads with more to offer',
    'Would prefer more flexibility in their career',
    'Has amassed great experience throughout their career',
    'Has, or could easily be, certified as business coaches',
    'Are at a stage in their career where they want to give back',
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-grow overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-[30vh] flex items-center justify-center bg-gradient-to-br from-[#3F51B5] via-[#5d6fd3] to-[#000051] text-white">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#000051]/80" />
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center pt-24 pb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-['Cormorant_Garamond']">
              About Proxxy
            </h1>
          </div>
        </section>

        {/* Today's Challenger Executive */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 font-['Cormorant_Garamond']">
                  Today's "Challenger Business" Executive...
                </h2>
              </div>
              <div className="space-y-4">
                {challenges.map((challenge, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 opacity-0 animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                  >
                    <div className="w-2 h-2 rounded-full bg-[#5d6fd3] mt-2 flex-shrink-0" />
                    <p className="text-gray-700">{challenge}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Image Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 font-['Cormorant_Garamond']">
                  Our Solution: The Executive Multiplier
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Our Executive Multiplier, or Proxxy, are professionally trained to leverage data-driven best practices and technology to support the up-and-coming Millennial leaders – The Challenger Executive.
                </p>
                <div className="space-y-3">
                  <h4 className="font-bold text-gray-900 text-lg">Your Proxxy delivers...</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>– Administrative Coverage</li>
                    <li>– Personal Efficiency</li>
                    <li>– Operational & Cultural Impact</li>
                    <li>– Proxxy Representation</li>
                    <li className="font-bold text-[#3F51B5]">...and most importantly, they deliver TIME!</li>
                  </ul>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#5d6fd3] to-[#3F51B5] rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500" />
                <Image
                  src="https://proxxy.com/wp-content/uploads/2023/01/our-services-images-1.png"
                  alt="Our Services"
                  width={600}
                  height={400}
                  className="relative rounded-2xl shadow-2xl w-full"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </section>

        {/* Today's Next Chapter Workforce */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 font-['Cormorant_Garamond']">
                  Today's "Next Chapter" Workforce...
                </h2>
              </div>
              <div className="space-y-4">
                {workforce.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#5d6fd3] mt-2 flex-shrink-0" />
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-[#1a237e] via-[#283593] to-[#0d1b5e] text-white">
          <div className="container mx-auto px-6 lg:px-12 text-center">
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

