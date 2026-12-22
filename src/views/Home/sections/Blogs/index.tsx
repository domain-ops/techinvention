"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import ScrollReveal from '../../../../components/Common/ScrollReveal';
import { useLanguage } from '../../../../context/LanguageContext';
import vaccineImg from '../../../../assets/images/case-study/vaccine_lab.png';

interface BlogPost {
    id: number;
    title: string;
    excerpt: string;
    date: string;
    category: string;
    image: string;
    link: string;
}

const FALLBACK_POSTS: BlogPost[] = [
    {
        id: 15,
        title: "Why LMICs Need Stronger Vaccine Manufacturing Capacity and How Partnerships Could Help",
        excerpt: "The COVID-19 pandemic exposed a critical vulnerability in global healthcare: access to life-saving vaccines can become uncertain when manufacturing capacity is concentrated in a...",
        date: "December 17, 2026",
        category: "Blog",
        image: "https://techinvention.com/blog/wp-content/uploads/2026/12/why-lmic-need-stronger-vaccine-manufacturing-capacity.png",
        link: "https://techinvention.com/blog/why-lmics-need-stronger-vaccine-manufacturing-capacity-and-how-partnerships-could-help/",
    },
];

const decodeHtml = (html: string): string => {
    const stripped = html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (typeof document !== 'undefined') {
        const txt = document.createElement('textarea');
        txt.innerHTML = stripped;
        return txt.value;
    }
    return stripped
        .replace(/&hellip;/g, '...')
        .replace(/&amp;/g, '&')
        .replace(/&rsquo;/g, '’')
        .replace(/&lsquo;/g, '‘')
        .replace(/&rdquo;/g, '”')
        .replace(/&ldquo;/g, '“')
        .replace(/&ndash;/g, '–')
        .replace(/&mdash;/g, '—')
        .replace(/&nbsp;/g, ' ');
};

const formatDate = (isoDate: string): string => {
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
};

const Blogs = () => {
    const { t } = useLanguage();
    const [posts, setPosts] = useState<BlogPost[]>(FALLBACK_POSTS);

    useEffect(() => {
        let isMounted = true;

        fetch('https://techinvention.com/blog/wp-json/wp/v2/posts?per_page=3&_embed')
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                if (!isMounted || !Array.isArray(data) || data.length === 0) return;
                const mapped: BlogPost[] = data.map((p: any) => ({
                    id: p.id,
                    title: decodeHtml(p.title?.rendered || ''),
                    excerpt: decodeHtml(p.excerpt?.rendered || ''),
                    date: formatDate(p.date || ''),
                    category: p._embedded?.['wp:term']?.[0]?.[0]?.name || 'Blog',
                    image: p._embedded?.['wp:featuredmedia']?.[0]?.source_url || vaccineImg,
                    link: p.link || 'https://techinvention.com/blog/',
                }));
                setPosts(mapped);
            })
            .catch(() => {
                // Keep initial fallback post when offline or unreachable
            });

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section id="blogs" className="py-16 md:py-20 relative w-full bg-brand-primary/5 border-t border-brand-primary/10 overflow-hidden">
            <div className="max-w-[1300px] mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <ScrollReveal direction="up" delay={0.1} className="text-left max-w-3xl">
                        <h2 className="text-[24px] md:text-[36px] font-medium tracking-tight text-brand-primary">
                            {t('blogs.titlePrefix') || 'Our'}{' '}
                            <span className="text-brand-secondary">{t('blogs.titleHighlight') || 'Blogs'}</span>
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal direction="up" delay={0.15} className="shrink-0">
                        <a href="https://techinvention.com/blog/" className="inline-block">
                            <motion.span
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="group inline-flex items-center gap-3 bg-[#1955A6] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:bg-[#1955A6]/90 shadow-md hover:shadow-lg"
                            >
                                <span>{t('blogs.viewAll') || 'View All Blogs'}</span>
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </motion.span>
                        </a>
                    </ScrollReveal>
                </div>

                {/* Blogs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, idx) => (
                        <ScrollReveal key={post.id} direction="up" delay={0.15 + idx * 0.1} className="flex">
                            <motion.article
                                whileHover={{ y: -6 }}
                                className="group h-full w-full flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-500"
                            >
                                <a href={post.link} className="block relative aspect-[21/10] w-full overflow-hidden bg-white border-b border-slate-100">
                                    <img
                                        loading="lazy"
                                        src={post.image || vaccineImg}
                                        alt={post.title}
                                        className="w-full h-full object-contain transform group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                                    />
                                </a>

                                <div className="p-6 md:p-7 flex flex-col flex-grow">
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                        <span className="bg-brand-primary/10 text-brand-primary text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase">
                                            {post.category}
                                        </span>
                                        <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium tracking-wide uppercase">
                                            <Calendar className="w-3.5 h-3.5" />
                                            <span>{post.date}</span>
                                        </div>
                                    </div>

                                    <h3 className="text-[18px] font-bold text-slate-900 mb-3 group-hover:text-brand-primary transition-colors duration-300 line-clamp-3 leading-snug">
                                        <a href={post.link}>{post.title}</a>
                                    </h3>

                                    <p className="text-slate-600 text-[15px] leading-relaxed mb-6 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-auto pt-2">
                                        <a
                                            href={post.link}
                                            className="inline-flex items-center gap-2 text-brand-primary font-semibold text-sm hover:text-brand-secondary transition-colors group/link"
                                        >
                                            <span>{t('blogs.readMore') || 'Read More'}</span>
                                            <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                                        </a>
                                    </div>
                                </div>
                            </motion.article>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blogs;
