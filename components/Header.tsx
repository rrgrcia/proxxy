'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Our Leaders', path: '/leaders' },
    { name: 'Services', path: '/services' },
    { 
      name: 'Our Thoughts', 
      path: '/blog',
      dropdown: [
        { name: 'All Content', path: '/blog' },
        { name: 'Case Studies', path: '/blog/case-studies' },
        { name: 'Selling a Business', path: '/blog/selling-business' },
        { name: 'Whitepapers', path: '/blog/whitepapers' },
        { name: 'Leadership', path: '/blog/leadership' },
        { name: 'Podcasts & Videos', path: '/blog/podcasts-videos' },
        { name: 'Management', path: '/blog/management' },
        { name: 'AI & Technology', path: '/blog/technology' },
        { name: 'Marketing', path: '/blog/marketing' },
      ]
    },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between py-4 lg:py-6">
            <Link href="/" className="relative z-50 transition-all duration-300 hover:scale-105">
              <Image
                src="https://proxxy.com/wp-content/uploads/2019/09/Proxxy-Letting-Leaders-Lead-Logo.png"
                alt="Proxxy - Letting Leaders Lead"
                width={200}
                height={48}
                className={`h-10 lg:h-12 w-auto transition-all duration-500 ${
                  isScrolled ? '' : 'brightness-0 invert'
                }`}
                unoptimized
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                link.dropdown ? (
                  <div
                    key={link.path}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      className={`text-sm font-semibold transition-all duration-300 relative group flex items-center gap-1 ${
                        pathname?.startsWith('/blog')
                          ? 'text-black'
                          : isScrolled
                          ? 'text-gray-700 hover:text-[#3F51B5]'
                          : 'text-white hover:text-white/80'
                      }`}
                    >
                      {link.name}
                      <ChevronDown size={16} className={`transition-transform duration-300 ${openDropdown === link.name ? 'rotate-180' : ''}`} />
                      <span
                        className={`absolute -bottom-1 left-0 h-0.5 bg-[#3F51B5] transition-all duration-300 ${
                          pathname?.startsWith('/blog') ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </button>
                    <div
                      className={`absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 ${
                        openDropdown === link.name ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`}
                    >
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.path}
                          href={item.path}
                          className="block px-6 py-3 text-sm text-gray-700 hover:bg-[#3F51B5] hover:text-white transition-all duration-300"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`text-sm font-semibold transition-all duration-300 relative group ${
                      pathname === link.path
                        ? 'text-black'
                        : isScrolled
                        ? 'text-gray-700 hover:text-[#3F51B5]'
                        : 'text-white hover:text-white/80'
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-[#3F51B5] transition-all duration-300 ${
                        pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                )
              ))}
              <Link
                href="/contact"
                className="px-6 py-2.5 bg-gradient-to-r from-[#5d6fd3] to-[#3F51B5] text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Get Started
              </Link>
            </nav>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden z-50 transition-colors duration-300 ${
                isMobileMenuOpen || !isScrolled ? 'text-white' : 'text-gray-900'
              }`}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#3F51B5] via-[#5d6fd3] to-[#000051]"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <nav className="relative h-full flex flex-col items-center justify-center gap-6 p-8 overflow-y-auto">
          {navLinks.map((link, index) => (
            link.dropdown ? (
              <div key={link.path} className="flex flex-col items-center gap-4">
                <Link
                  href={link.path}
                  className={`text-2xl font-bold text-white hover:text-white/80 transition-all duration-300 transform ${
                    isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {link.name}
                </Link>
                <div className="flex flex-col items-center gap-2">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`text-lg text-white/80 hover:text-white transition-all duration-300 transform ${
                        isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                      }`}
                      style={{ transitionDelay: `${(index + 1) * 50}ms` }}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.path}
                href={link.path}
                className={`text-2xl font-bold text-white hover:text-white/80 transition-all duration-300 transform ${
                  isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {link.name}
              </Link>
            )
          ))}
          <Link
            href="/contact"
            className={`px-8 py-3 bg-white text-[#3F51B5] rounded-full font-bold hover:bg-white/90 transition-all duration-300 transform ${
              isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: `${navLinks.length * 50}ms` }}
          >
            Get Started
          </Link>
        </nav>
      </div>
    </>
  );
}

