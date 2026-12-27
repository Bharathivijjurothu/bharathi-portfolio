import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Check } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Experience() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="experience" className="bg-[#ffffff] py-16 border-t border-[#e5e7eb]">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader
          eyebrow="05 · Experience"
          title={experienceData.heading}
          subtitle="Practical web application development, frontend implementation, and debugging experience."
          actionLabel="View Projects"
          actionHref="#projects"
          onActionClick={scrollToProjects}
        />

        {/* Featured Dark Brand Card (4px radius Charcoal #222834) */}
        <div className="space-y-6">
          {experienceData.items.map((item, idx) => (
            <motion.div
              key={`${item.company}-${idx}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="rounded-[4px] bg-[#222834] text-[#ffffff] p-6 sm:p-8 border border-[#050505]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#373f51]">
                <span className="inline-flex items-center gap-2 font-gt-m text-[14px] font-medium text-[#ffffff]">
                  <Briefcase className="w-4 h-4 text-[#d0d4dc]" strokeWidth={1.5} />
                  <span>{item.company}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[32px] bg-[#14171f] border border-[#373f51] font-gt-m text-[12px] font-medium text-[#d0d4dc]">
                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{item.duration}</span>
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6">
                  <h3 className="font-gt-l text-[28px] sm:text-[36px] font-medium leading-[1.15] tracking-[-0.01em] text-[#ffffff]">
                    {item.position}
                  </h3>
                  <p className="mt-3 font-gt-m text-[15px] text-[#d0d4dc] leading-[1.6]">
                    {item.description}
                  </p>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {item.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-[4px] bg-[#14171f] border border-[#373f51] p-3.5 font-gt-m text-[13px] text-[#ffffff]"
                    >
                      <Check
                        className="w-4 h-4 text-[#f0fb96] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
