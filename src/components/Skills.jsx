import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data/portfolioData';
import { TechIcon } from '../assets/TechIcons';
import SectionHeader from './SectionHeader';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', ...skillsData.categories.map((c) => c.category)];
  const pillTabs = tabs.slice(0, 3);
  const linkTabs = tabs.slice(3);

  const visibleCategories =
    activeTab === 'All'
      ? skillsData.categories
      : skillsData.categories.filter((c) => c.category === activeTab);

  return (
    <section id="skills" className="bg-[#f5f6f9] py-16 border-t border-[#e5e7eb]">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader
          eyebrow="02 · Capabilities"
          title={skillsData.heading}
          subtitle="A focused toolkit for building responsive user interfaces, structured APIs, and database-driven web applications."
        />

        {/* Contra Category Tab Bar (first 3 in Mist pill container, remaining as Slate text links) */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-4 mb-6"
        >
          <div className="inline-flex items-center p-1 rounded-[16px] bg-[#ffffff] border border-[#e5e7eb]">
            {pillTabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-[12px] font-gt-m text-[14px] font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#f5f6f9] text-[#14171f] font-semibold contra-tab-inset'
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
                className={`font-gt-m text-[15px] font-medium transition-colors cursor-pointer ${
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
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: groupIdx * 0.05 }}
              className="rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] p-5"
            >
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#e5e7eb]">
                <div>
                  <h3 className="font-gt-l text-[18px] font-semibold text-[#14171f]">
                    {group.category}
                  </h3>
                  <p className="mt-0.5 font-gt-m text-[13px] text-[#677084]">
                    {group.description}
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-[32px] bg-[#f5f6f9] border border-[#e5e7eb] font-gt-m text-[12px] font-medium text-[#373f51] shrink-0">
                  {group.items.length}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[32px] bg-[#f5f6f9] border border-[#e5e7eb] hover:border-[#14171f] transition-colors"
                  >
                    <span className="text-[#14171f] shrink-0">
                      <TechIcon iconKey={skill.iconKey} className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-gt-m text-[13px] font-medium text-[#14171f]">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
