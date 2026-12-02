import React, { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import { getPost, postsByDate } from '../data/blogPosts';

const Block = ({ block }) => {
  if (typeof block === 'string') {
    return <p className="text-[16px] md:text-[17px] text-[#44464f] leading-[1.8] mb-5">{block}</p>;
  }
  if (block.h2) {
    return (
      <h2 className="text-[22px] md:text-[28px] font-['Work_Sans'] font-bold text-[#00123d] mt-10 mb-4 leading-[1.25]">
        {block.h2}
      </h2>
    );
  }
  if (block.ul) {
    return (
      <ul className="space-y-3 mb-6">
        {block.ul.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-[16px] md:text-[17px] text-[#44464f] leading-[1.7]">
            <span className="w-1.5 h-1.5 bg-[#b6171e] rounded-full shrink-0 mt-[0.65em]"></span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  return null;
};

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);

  useEffect(() => {
    if (post) {
      const prev = document.title;
      document.title = `${post.title} | DryState Restoration`;
      return () => {
        document.title = prev;
      };
    }
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const others = postsByDate.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <main className="pt-[72px] lg:pt-[80px] font-['Inter'] bg-[#f8f9fa]">
      {/* Hero */}
      <section className="bg-[#00123d] py-14 md:py-16">
        <div className="max-w-[820px] mx-auto px-6">
          <Link to="/blog" className="inline-flex items-center gap-1 text-[#b3c5ff] text-[13px] font-bold uppercase tracking-wider no-underline hover:text-white transition-colors mb-6">
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Blog
          </Link>
          <span className="inline-block py-1 px-3 bg-[#b6171e] text-white font-bold text-[10px] md:text-[11px] uppercase tracking-[0.1em] mb-5">
            {post.category}
          </span>
          <h1 className="text-[28px] md:text-[42px] font-['Work_Sans'] font-black text-white mb-5 leading-[1.15]">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-[13px] md:text-[14px] text-[#b3c5ff] font-medium">
            <span>{post.dateDisplay}</span>
            <span className="w-1 h-1 rounded-full bg-[#b3c5ff]/60"></span>
            <span>{post.readingTime}</span>
          </div>
        </div>
      </section>

      {/* Featured image */}
      <div className="max-w-[900px] mx-auto px-6 -mt-8 md:-mt-10 relative z-10">
        <img
          src={post.image}
          alt={post.imageAlt}
          className="w-full rounded-2xl shadow-xl border-4 border-white"
        />
      </div>

      {/* Article body */}
      <article className="py-12 md:py-16">
        <div className="max-w-[760px] mx-auto px-6">
          {post.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}

          {/* FAQ */}
          {post.faqs && post.faqs.length > 0 && (
            <div className="mt-12 pt-10 border-t border-slate-200">
              <h2 className="text-[22px] md:text-[28px] font-['Work_Sans'] font-bold text-[#00123d] mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {post.faqs.map((faq, i) => (
                  <details key={i} className="group border border-slate-200 bg-white p-5 md:p-6 rounded-xl" open={i === 0}>
                    <summary className="flex justify-between items-center gap-4 text-[16px] md:text-[18px] font-['Work_Sans'] font-bold text-[#00123d] cursor-pointer list-none">
                      {faq.q}
                      <span className="material-symbols-outlined transition-transform group-open:rotate-180 text-[#b6171e]">expand_more</span>
                    </summary>
                    <p className="text-[15px] md:text-[16px] text-[#44464f] leading-[1.8] pt-4 mt-4 border-t border-slate-100">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          )}

          {/* Closing CTA */}
          <div className="mt-12 bg-[#00123d] rounded-2xl p-8 md:p-10 text-center">
            <h2 className="text-[22px] md:text-[28px] font-['Work_Sans'] font-bold text-white mb-4">
              {post.closingTitle}
            </h2>
            {post.closing.map((para, i) => (
              <p key={i} className="text-[15px] md:text-[16px] text-white/75 leading-[1.8] mb-3">
                {para}
              </p>
            ))}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
              <a
                href="tel:2147851130"
                className="inline-flex items-center justify-center gap-2 bg-[#b6171e] text-white px-7 py-4 rounded-[4px] font-black text-[14px] uppercase tracking-widest hover:bg-[#930010] transition-all no-underline"
              >
                <span className="material-symbols-outlined text-[20px]">call</span>
                Call (214) 785-1130
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/25 text-white px-7 py-4 rounded-[4px] font-black text-[14px] uppercase tracking-widest hover:bg-white/20 transition-all no-underline"
              >
                Request Service
              </Link>
            </div>
            {post.related && post.related.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#b3c5ff] font-bold mb-3">Related Services</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  {post.related.map((r) => (
                    <Link
                      key={r.to}
                      to={r.to}
                      className="text-[13px] font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-full no-underline transition-all"
                    >
                      {r.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>

      {/* More articles */}
      {others.length > 0 && (
        <section className="pb-16 md:pb-24">
          <div className="max-w-[900px] mx-auto px-6">
            <h2 className="text-[20px] md:text-[24px] font-['Work_Sans'] font-bold text-[#00123d] mb-6">More from the DryState Blog</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all no-underline"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#f1f5f9]">
                    <img src={p.image} alt={p.imageAlt} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform" />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] uppercase tracking-[0.1em] font-bold text-[#b6171e]">{p.category}</span>
                    <h3 className="text-[16px] md:text-[18px] font-['Work_Sans'] font-bold text-[#00123d] mt-2 leading-snug group-hover:text-[#b6171e] transition-colors">{p.title}</h3>
                    <p className="text-[12px] text-[#757681] mt-2">{p.dateDisplay} · {p.readingTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
};

export default BlogPost;
