import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import TrustBar from '../components/TrustBar';
import { postsByDate } from '../data/blogPosts';
import useSeo from '../hooks/useSeo';

const Blog = () => {
  useSeo({
    title: 'Our Blog | Water, Fire & Storm Damage Restoration Tips DFW',
    description:
      'Our blog from DryState shares practical tips on water damage cleanup, fire and smoke recovery, storm prep, and mold prevention for DFW property owners.',
  });
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.1 }
    );
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="pt-[72px] lg:pt-[80px] font-['Inter'] bg-[#f8f9fa]">
      {/* Hero */}
      <section className="bg-[#00123d] py-16 md:py-20">
        <div className="max-w-[900px] mx-auto px-6 text-center reveal">
          <span className="inline-block py-1 px-3 bg-[#b6171e] text-white font-bold text-[10px] md:text-[12px] uppercase tracking-[0.1em] mb-6">
            RESTORATION TIPS & NEWS
          </span>
          <h1 className="text-[32px] md:text-[48px] font-['Work_Sans'] font-black text-white mb-4 leading-[1.1]">
            DryState Blog
          </h1>
          <p className="text-[15px] md:text-[17px] text-[#b3c5ff] font-medium max-w-[640px] mx-auto leading-[1.7]">
            Practical guides on water, fire, storm, and mold damage — plus tips to protect your
            home and business across the Dallas–Fort Worth Metroplex.
          </p>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* Article grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal">
            {postsByDate.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all no-underline flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#f1f5f9]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 md:p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] uppercase tracking-[0.1em] font-bold text-[#b6171e]">{post.category}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span className="text-[12px] text-[#757681]">{post.dateDisplay}</span>
                  </div>
                  <h2 className="text-[19px] md:text-[22px] font-['Work_Sans'] font-bold text-[#00123d] leading-snug mb-3 group-hover:text-[#b6171e] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-[14px] md:text-[15px] text-[#44464f] leading-[1.7] mb-5 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 text-[13px] font-bold text-[#00123d] group-hover:text-[#b6171e] transition-colors">
                    Read Article
                    <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Blog;
