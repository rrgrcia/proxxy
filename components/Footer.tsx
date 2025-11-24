import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#3F51B5] via-[#5d6fd3] to-[#000051] text-white">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Image
              src="https://proxxy.com/wp-content/uploads/2019/09/Proxxy-Letting-Leaders-Lead-Logo.png"
              alt="Proxxy"
              width={200}
              height={48}
              className="h-10 w-auto brightness-0 invert"
              unoptimized
            />
            <p className="text-white/80 text-sm leading-relaxed">
              Your Executive Multiplier. Remote executive support helping leaders focus on high-impact work.
            </p>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-bold text-lg mb-6">Connect With Us</h3>
            <div className="space-y-3 text-sm">
              <a
                href="tel:8447769991"
                className="block text-white/80 hover:text-white transition-colors duration-300"
              >
                844.PROXXY1 (844.776.9991)
              </a>
              <a
                href="mailto:info@proxxy.com"
                className="block text-white/80 hover:text-white transition-colors duration-300"
              >
                info@proxxy.com
              </a>
            </div>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.facebook.com/yourproxxy/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/yourproxxy/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://twitter.com/yourproxxy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://www.linkedin.com/company/yourproxxy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">Quick Links</h3>
            <div className="space-y-3 text-sm">
              <Link
                href="/about"
                className="block text-white/80 hover:text-white transition-colors duration-300"
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="block text-white/80 hover:text-white transition-colors duration-300"
              >
                Our Services
              </Link>
              <Link
                href="/leaders"
                className="block text-white/80 hover:text-white transition-colors duration-300"
              >
                Our Leaders
              </Link>
              <Link
                href="/contact"
                className="block text-white/80 hover:text-white transition-colors duration-300"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-lg mb-6">Legal</h3>
            <div className="space-y-3 text-sm">
              <a
                href="https://proxxy.com/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/80 hover:text-white transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="https://proxxy.com/SMS-Opt-In/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/80 hover:text-white transition-colors duration-300"
              >
                SMS Opt-In/Opt-Out
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Proxxy. All rights reserved. Letting Leaders Lead.</p>
        </div>
      </div>
    </footer>
  );
}

