import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { aiTechnologiesData } from '../data/portfolioData';
import { TechIcon } from '../assets/TechIcons';
import SectionHeader from './SectionHeader';

export default function AITechnologies() {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', ...aiTechnologiesData.categories.map((c) => c.category)];
  const pillTabs = tabs.slice(0, 3);
  const linkTabs = tabs.slice(3);

  const visibleCategories =
    activeTab === 'All'
      ? aiTechnologiesData.categories
      : aiTechnologiesData.categories.filter((c) => c.category === activeTab);

  return (
    <section
      id="ai-technologies"
      className="bg-[#ffffff] py-16 border-t border-[#e5e7eb]"
    >
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader
          eyebrow={`03 · ${aiTechnologiesData.eyebrow}`}
          title={aiTechnologiesData.heading}
          subtitle={aiTechnologiesData.subtitle}
        />

        {/* Category Tab Bar */}
        <div
          role="tablist"
          aria-label="Filter AI and emerging technologies by category"
          className="flex flex-wrap items-center gap-4 mb-6"
        >
          <div className="inline-flex flex-wrap items-center p-1 rounded-[16px] bg-[#f5f6f9] border border-[#e5e7eb]">
            {pillTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-[12px] font-gt-m text-[13px] font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#ffffff] text-[#14171f] font-semibold contra-tab-inset'
                      : 'text-[#677084] hover:text-[#14171f]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {linkTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`font-gt-m text-[14px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#14171f] underline underline-offset-4'
                    : 'text-[#677084] hover:text-[#14171f]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 4px-radius Paper Directory Cards */}
        <div
          className={`grid grid-cols-1 ${
            visibleCategories.length > 1 ? 'md:grid-cols-2' : ''
          } gap-4`}
        >
          {visibleCategories.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: groupIdx * 0.05 }}
              className="rounded-[4px] bg-[#f5f6f9] border border-[#e5e7eb] p-5 flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#e5e7eb]">
                <div>
                  <h3 className="font-gt-l text-[18px] font-semibold text-[#14171f]">
                    {group.category}
                  </h3>
                  <p className="mt-0.5 font-gt-m text-[13px] text-[#677084] leading-[1.45]">
                    {group.description}
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-[32px] bg-[#ffffff] border border-[#e5e7eb] font-gt-m text-[12px] font-medium text-[#373f51] shrink-0">
                  {group.items.length}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {group.items.map((tech) => (
                  <motion.div
                    key={tech.name}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.14 }}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] hover:border-[#14171f] transition-colors"
                  >
                    <span className="w-7 h-7 rounded-[4px] bg-[#f5f6f9] border border-[#e5e7eb] flex items-center justify-center text-[#14171f] shrink-0">
                      <TechIcon iconKey={tech.iconKey} className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-gt-m text-[13px] font-medium text-[#14171f] leading-snug">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Honest Learning Note */}
        {aiTechnologiesData.note && (
          <div className="mt-4 rounded-[4px] bg-[#f5f6f9] border border-[#e5e7eb] px-4 py-3 flex items-center gap-2.5 font-gt-m text-[13px] text-[#677084]">
            <Sparkles className="w-4 h-4 text-[#14171f] shrink-0" strokeWidth={1.5} />
            <span>{aiTechnologiesData.note}</span>
          </div>
        )}
      </div>
    </section>
  );
}
