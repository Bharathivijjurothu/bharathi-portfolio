import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, Cpu, GraduationCap } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section id="education" className="bg-[#f5f6f9] py-16 border-t border-[#e5e7eb]">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader
          eyebrow="06 · Academic Background"
          title={educationData.heading}
          subtitle="Computer Science & Engineering foundation with specialization in Artificial Intelligence & Machine Learning."
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] p-6"
        >
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-10 h-10 rounded-[4px] bg-[#f5f6f9] border border-[#e5e7eb] flex items-center justify-center text-[#14171f]">
              <GraduationCap className="w-5 h-5" strokeWidth={1.5} />
            </div>

            <div className="flex-1">
              <h3 className="font-gt-l text-[19px] sm:text-[23px] font-medium text-[#14171f]">
                {educationData.degree}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-gt-m text-[14px] text-[#677084]">
                <span className="inline-flex items-center gap-2 text-[#14171f]">
                  <Building2 className="w-4 h-4 text-[#677084]" strokeWidth={1.5} />
                  <span>{educationData.institution}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-[32px] bg-[#f5f6f9] border border-[#e5e7eb] text-[12px] font-medium text-[#373f51]">
                  <Calendar className="w-3.5 h-3.5 text-[#677084]" strokeWidth={1.5} />
                  <span>{educationData.graduationYear}</span>
                </span>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[32px] bg-[#f5f6f9] border border-[#e5e7eb]">
                <Cpu className="w-4 h-4 text-[#14171f] shrink-0" strokeWidth={1.5} />
                <p className="font-gt-m text-[13px] text-[#14171f]">
                  <span className="text-[#677084]">Specialization: </span>
                  <span className="font-medium">{educationData.specialization}</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
