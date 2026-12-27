import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  actionLabel,
  actionHref,
  onActionClick,
  actionDownload,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6"
    >
      <div>
        {eyebrow && (
          <p className="font-gt-l text-[10px] font-semibold uppercase tracking-[0.15em] text-[#677084] mb-1.5">
            {eyebrow}
          </p>
        )}
        <h2 className="font-gt-l text-[23px] font-medium leading-[1.39] tracking-[-0.23px] text-[#14171f]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 font-gt-m text-[14px] font-normal leading-[1.43] text-[#677084] max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && (
        <div className="shrink-0">
          <a
            href={actionHref || '#'}
            onClick={onActionClick}
            download={actionDownload}
            className="font-gt-m text-[14px] font-medium text-[#373f51] hover:text-[#14171f] transition-colors inline-flex items-center gap-1"
          >
            <span>{actionLabel}</span>
            <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      )}
    </motion.div>
  );
}
