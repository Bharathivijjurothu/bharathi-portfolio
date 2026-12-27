import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Linkedin, Search } from 'lucide-react';
import { heroData, siteConfig } from '../data/portfolioData';

const trendingCards = [
  {
    title: 'ZoStay & MERN',
    desc: 'Full-stack hostel bed-booking platform with Redux & MongoDB',
    metaLeft: '04 Projects',
    metaRight: 'MERN Stack',
    bgClass: 'bg-[#6a57e3]',
    target: 'projects',
  },
  {
    title: 'Bharathi Vijjurothu',
    desc: 'Computer Science graduate crafting responsive web applications',
    metaLeft: 'Available',
    metaRight: 'Open to Work',
    bgClass: 'bg-[#14171f]',
    target: 'about',
  },
  {
    title: 'AI & RAG Workflows',
    desc: 'Exploring LLMs, Gemini, LangChain, LangGraph & Vector DBs',
    metaLeft: '21 Areas',
    metaRight: '4 Categories',
    bgClass: 'bg-[#45192f]',
    target: 'ai-technologies',
  },
  {
    title: 'Vivtej Internship',
    desc: '3-month Web Development Intern delivering real frontend tasks',
    metaLeft: '3 Months',
    metaRight: 'Experience',
    bgClass: 'bg-[#222834]',
    target: 'experience',
  },
];

export default function Hero() {
  const [mode, setMode] = useState('fullstack');
  const [query, setQuery] = useState('');

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickJump = (e) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) {
      scrollToSection(mode === 'ai' ? 'ai-technologies' : 'projects');
      return;
    }
    if (q.includes('ai') || q.includes('llm') || q.includes('rag') || q.includes('gemini') || q.includes('agent')) {
      scrollToSection('ai-technologies');
    } else if (q.includes('skill') || q.includes('react') || q.includes('node') || q.includes('mongo')) {
      scrollToSection('skills');
    } else if (q.includes('exp') || q.includes('intern') || q.includes('vivtej')) {
      scrollToSection('experience');
    } else if (q.includes('edu') || q.includes('tech') || q.includes('college')) {
      scrollToSection('education');
    } else if (q.includes('contact') || q.includes('mail') || q.includes('hire')) {
      scrollToSection('contact');
    } else {
      scrollToSection('projects');
    }
  };

  return (
    <section id="home" className="contra-hero-wash pt-10 pb-14 sm:pt-14 sm:pb-16 border-b border-[#e5e7eb]">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Centered Binary Segmented Tab Switcher */}
        <div className="flex justify-center mb-8">
          <div
            role="tablist"
            aria-label="Portfolio focus mode"
            className="inline-flex items-center p-1 rounded-[16px] bg-[#f5f6f9] border border-[#e5e7eb]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'fullstack'}
              onClick={() => setMode('fullstack')}
              className={`px-4 py-1.5 rounded-[12px] font-gt-m text-[14px] font-medium transition-all cursor-pointer ${
                mode === 'fullstack'
                  ? 'bg-[#ffffff] text-[#14171f] font-semibold contra-tab-inset'
                  : 'text-[#677084] hover:text-[#14171f]'
              }`}
            >
              FULL-STACK DEV
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'ai'}
              onClick={() => setMode('ai')}
              className={`px-4 py-1.5 rounded-[12px] font-gt-m text-[14px] font-medium transition-all cursor-pointer ${
                mode === 'ai'
                  ? 'bg-[#ffffff] text-[#14171f] font-semibold contra-tab-inset'
                  : 'text-[#677084] hover:text-[#14171f]'
              }`}
            >
              AI &amp; EMERGING TECH
            </button>
          </div>
        </div>

        {/* Centered 58px Display Headline */}
        <div className="max-w-[760px] mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="font-gt-l text-[11px] font-semibold uppercase tracking-[0.15em] text-[#373f51] mb-4"
          >
            {heroData.greeting} · {siteConfig.availability}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-gt-l text-[40px] sm:text-[52px] lg:text-[58px] font-medium leading-[1.05] tracking-[-0.58px] text-[#14171f]"
          >
            {heroData.headlineLine1} Through Code &amp; Creativity.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-4 font-gt-m text-[15px] text-[#373f51] leading-[1.5] max-w-xl mx-auto"
          >
            {siteConfig.fullName} — {siteConfig.role}. {heroData.description}
          </motion.p>
        </div>

        {/* Centered Hero Discovery Bar (16px radius, 56px height, Charcoal Search pill) */}
        <motion.form
          onSubmit={handleQuickJump}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="mt-7 max-w-[720px] mx-auto h-14 px-3 pl-4 rounded-[16px] bg-[#f5f6f9] border border-[#e5e7eb] flex items-center gap-3 contra-btn-shadow"
        >
          <Search className="w-4 h-4 text-[#677084] shrink-0" strokeWidth={1.75} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              mode === 'ai'
                ? 'Jump to LLMs, RAG, LangChain, Vector DBs...'
                : 'Jump to ZoStay, RideConnect, React, Node.js...'
            }
            aria-label="Quick navigate portfolio sections"
            className="flex-1 bg-transparent text-[14px] text-[#14171f] placeholder:text-[#9ba2b0] focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 py-[7px] rounded-[24px] bg-[#222834] text-[#ffffff] font-gt-m text-[14px] font-medium hover:bg-[#14171f] transition-colors cursor-pointer"
          >
            Explore
          </button>
        </motion.form>

        {/* Secondary CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.24 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={siteConfig.resumeUrl}
            download={siteConfig.resumeFileName}
            className="inline-flex items-center gap-1.5 px-4 py-[7px] rounded-[24px] bg-[#ffffff] border border-[#e5e7eb] font-gt-m text-[14px] font-medium text-[#14171f] hover:bg-[#f5f6f9] transition-colors contra-btn-shadow"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Download Resume</span>
          </a>

          <a
            href={siteConfig.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-[7px] rounded-[24px] bg-[#ffffff] border border-[#e5e7eb] font-gt-m text-[14px] font-medium text-[#14171f] hover:bg-[#f5f6f9] transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>LinkedIn</span>
          </a>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center px-4 py-[7px] rounded-[24px] bg-[#222834] text-[#ffffff] font-gt-m text-[14px] font-medium contra-btn-shadow hover:bg-[#14171f] transition-colors cursor-pointer"
          >
            Let&apos;s Connect
          </button>
        </motion.div>

        {/* 4-Column Trending Topic Cards (4px radius, 8px gap, ~180px tall) */}
        <div className="mt-10">
          <p className="font-gt-l text-[10px] font-semibold uppercase tracking-[0.15em] text-[#373f51] mb-3">
            Portfolio Highlights
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {trendingCards.map((card, idx) => (
              <motion.button
                key={card.title}
                type="button"
                onClick={() => scrollToSection(card.target)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 + idx * 0.05 }}
                className={`text-left rounded-[4px] ${card.bgClass} p-3.5 min-h-[168px] flex flex-col justify-between text-[#ffffff] hover:opacity-95 transition-opacity cursor-pointer`}
              >
                <div>
                  <h3 className="font-gt-l text-[19px] font-medium leading-[1.25] tracking-[-0.19px]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 font-gt-m text-[13px] text-[#ffffff]/80 leading-[1.4]">
                    {card.desc}
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between text-[12px] text-[#ffffff]/90 font-medium">
                  <span>{card.metaLeft}</span>
                  <span className="px-2.5 py-0.5 rounded-[32px] bg-[#ffffff]/15 text-[11px]">
                    {card.metaRight}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
