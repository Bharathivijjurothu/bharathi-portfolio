import React from 'react';
import { motion } from 'framer-motion';
import { Download, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { aboutData, siteConfig } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const iconMap = {
  graduation: GraduationCap,
  layers: Layers,
  sparkles: Sparkles,
};

export default function About() {
  return (
    <section id="about" className="bg-[#ffffff] py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader
          eyebrow="01 · Profile"
          title={aboutData.heading}
          subtitle="Computer Science graduate building responsive interfaces, REST APIs, and full-stack applications."
          actionLabel="Download Resume (PDF)"
          actionHref={siteConfig.resumeUrl}
          actionDownload={siteConfig.resumeFileName}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Paper Bio Card (4px radius) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] p-6 space-y-4"
          >
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'font-gt-m text-[16px] font-medium leading-[1.55] text-[#14171f]'
                    : 'font-gt-m text-[14px] font-normal leading-[1.6] text-[#677084]'
                }
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-2">
              <a
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFileName}
                className="inline-flex items-center gap-1.5 px-4 py-[7px] rounded-[24px] bg-[#222834] text-[#ffffff] font-gt-m text-[14px] font-medium contra-btn-shadow hover:bg-[#14171f] transition-colors"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Featured Brand Dark Card + 3 Highlight Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="rounded-[4px] bg-[#222834] text-[#ffffff] p-4 flex items-center gap-4"
            >
              <div className="w-16 h-16 shrink-0 rounded-[4px] overflow-hidden border border-[#373f51] bg-[#14171f]">
                <img
                  src={siteConfig.profileImage}
                  alt={`${siteConfig.fullName} profile`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-gt-l text-[16px] font-medium text-[#ffffff]">
                  {siteConfig.fullName}
                </p>
                <p className="font-gt-m text-[13px] text-[#d0d4dc]">
                  {siteConfig.role}
                </p>
              </div>
            </motion.div>

            {aboutData.highlights.map((item, idx) => {
              const Icon = iconMap[item.iconKey] || Sparkles;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-[4px] bg-[#f5f6f9] border border-[#e5e7eb] p-3.5 flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] flex items-center justify-center text-[#14171f] shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-gt-m text-[14px] font-semibold text-[#14171f]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 font-gt-m text-[13px] text-[#677084] leading-[1.45]">
                      {item.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
