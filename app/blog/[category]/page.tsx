'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Search, Calendar, User } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { blogPosts, categories } from '@/lib/blogData';

export default function BlogCategory() {
  const params = useParams();
  const category = params?.category as string;
  const [searchQuery, setSearchQuery] = useState('');

  const currentCategory = categories.find(cat => cat.slug === category) || categories[0];
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = !category || post.category === category;
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-grow overflow-hidden">
        {/* Hero */}
        <section className="relative min-h-[30vh] flex items-center justify-center bg-gradient-to-br from-[#3F51B5] via-[#5d6fd3] to-[#000051] text-white">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1920')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#000051]/80" />
          
          <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center pt-24 pb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-['Cormorant_Garamond']">
              {currentCategory.displayName}
            </h1>
            <p className="text-lg lg:text-xl text-blue-100 max-w-3xl mx-auto">
              Here's a collection of resources that can help you and your business succeed.
            </p>
          </div>
        </section>

        {/* Category Navigation */}
        <section className="sticky top-20 z-30 bg-white shadow-md border-b border-gray-200">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12">
            <div className="flex overflow-x-auto py-4 gap-3 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400 -mx-4 sm:mx-0 px-4 sm:px-0">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={cat.slug ? `/blog/${cat.slug}` : '/blog'}
                  className={`px-5 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap transition-all duration-300 flex-shrink-0 min-w-fit ${
                    (category === cat.slug || (!category && cat.slug === ''))
                      ? 'bg-gradient-to-r from-[#5d6fd3] to-[#3F51B5] text-white shadow-lg scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                  }`}
                >
                  {cat.displayName || cat.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Search Section */}
        <section className="py-8 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3F51B5] focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-6 lg:px-12">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-xl text-gray-600">No articles found. Try a different search or category.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <a
                    key={post.id}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        width={400}
                        height={250}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        unoptimized
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-4 py-1 bg-[#3F51B5] text-white text-xs font-bold rounded-full">
                          {categories.find(c => c.slug === post.category)?.name || 'Article'}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {post.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {post.date}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#3F51B5] transition-colors duration-300 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-2 text-[#3F51B5] font-semibold group-hover:gap-3 transition-all duration-300">
                        Read More
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#3F51B5] to-[#000051] rounded-3xl shadow-2xl p-12 text-white text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-['Cormorant_Garamond']">
                The Leader's List
              </h2>
              <p className="text-blue-100 mb-8">
                Sign up and get the latest SMB insights straight into your inbox.
              </p>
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

