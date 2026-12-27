import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Github, Info, X } from 'lucide-react';
import { projectsData, siteConfig } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const isPlaceholderUrl = (url) => !url || url === '#';

export default function Projects() {
  const [previewProject, setPreviewProject] = useState(null);
  const [previewAction, setPreviewAction] = useState('Live Demo');

  const handleProjectLink = (e, project, url, actionLabel) => {
    if (isPlaceholderUrl(url)) {
      e.preventDefault();
      setPreviewAction(actionLabel);
      setPreviewProject(project);
    }
  };

  return (
    <section id="projects" className="bg-[#f5f6f9] py-16 border-t border-[#e5e7eb]">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader
          eyebrow="04 · Portfolio Wall"
          title={projectsData.heading}
          subtitle={projectsData.subtitle}
          actionLabel="View GitHub Profile"
          actionHref={siteConfig.contact.githubUrl}
        />

        {/* 4-Column Image Mosaic Header Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-6">
          {projectsData.items.map((project) => (
            <a
              key={`mosaic-${project.id}`}
              href={`#project-${project.id}`}
              className="overflow-hidden rounded-[4px] border border-[#e5e7eb] bg-[#ffffff] aspect-[16/10] block hover:opacity-90 transition-opacity"
            >
              <img
                src={project.thumbnail}
                alt={`${project.title} mosaic`}
                className="w-full h-full object-cover"
              />
            </a>
          ))}
        </div>

        {/* Project Showcase Cards (4px radius, Paper #ffffff, full-bleed top thumbnail) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projectsData.items.map((project, idx) => (
            <motion.article
              id={`project-${project.id}`}
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex flex-col rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] overflow-hidden"
            >
              {/* Full-bleed thumbnail at top (zero inner radius) */}
              <div className="overflow-hidden bg-[#f5f6f9] border-b border-[#e5e7eb] aspect-[16/10]">
                <img
                  src={project.thumbnail}
                  alt={`${project.title} preview`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card Body (compact directory density) */}
              <div className="flex flex-col flex-1 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-gt-l text-[19px] font-semibold tracking-[-0.19px] text-[#14171f]">
                    {project.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-[32px] bg-[#f5f6f9] border border-[#e5e7eb] font-gt-m text-[12px] font-medium text-[#677084]">
                    {project.number}
                  </span>
                </div>

                <p className="mt-2 font-gt-m text-[14px] text-[#677084] leading-[1.5]">
                  {project.description}
                </p>

                {/* Features List */}
                <div className="mt-4 pt-3 border-t border-[#e5e7eb]">
                  <p className="font-gt-l text-[10px] font-semibold uppercase tracking-[0.15em] text-[#677084] mb-2">
                    Key Features
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-1.5 font-gt-m text-[13px] text-[#14171f]"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-[#373f51] shrink-0 mt-0.5"
                          strokeWidth={1.5}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 32px Pill Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-[32px] bg-[#f5f6f9] border border-[#e5e7eb] font-gt-m text-[12px] font-medium text-[#14171f]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* 24px Pill Buttons */}
                <div className="mt-auto pt-5 flex flex-wrap items-center gap-2.5">
                  <a
                    href={project.liveUrl || '#'}
                    target={isPlaceholderUrl(project.liveUrl) ? undefined : '_blank'}
                    rel={isPlaceholderUrl(project.liveUrl) ? undefined : 'noopener noreferrer'}
                    onClick={(e) =>
                      handleProjectLink(e, project, project.liveUrl, 'Live Demo')
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-[7px] rounded-[24px] bg-[#222834] text-[#ffffff] font-gt-m text-[14px] font-medium contra-btn-shadow hover:bg-[#14171f] transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </a>

                  <a
                    href={
                      !isPlaceholderUrl(project.githubUrl)
                        ? project.githubUrl
                        : siteConfig.contact.githubUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-[7px] rounded-[24px] bg-[#ffffff] border border-[#e5e7eb] text-[#14171f] font-gt-m text-[14px] font-medium hover:bg-[#f5f6f9] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Placeholder Link Preview Modal */}
      <AnimatePresence>
        {previewProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            className="fixed inset-0 z-50 bg-[#14171f]/45 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="w-full max-w-lg rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] p-6 contra-btn-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-gt-l text-[10px] font-semibold uppercase tracking-[0.15em] text-[#677084]">
                    Project {previewProject.number} · {previewAction}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-gt-l text-[23px] font-medium text-[#14171f]"
                  >
                    {previewProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  aria-label="Close project preview"
                  className="w-8 h-8 rounded-[24px] border border-[#e5e7eb] bg-[#f5f6f9] flex items-center justify-center text-[#14171f] cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <p className="mt-3 font-gt-m text-[14px] text-[#677084] leading-[1.5]">
                {previewProject.description}
              </p>

              <div className="mt-4 rounded-[4px] bg-[#f5f6f9] border border-[#e5e7eb] p-4 flex items-start gap-3">
                <Info className="w-4 h-4 text-[#222834] shrink-0 mt-0.5" strokeWidth={1.5} />
                <p className="font-gt-m text-[13px] text-[#14171f] leading-[1.5]">
                  The <strong>{previewAction}</strong> URL for{' '}
                  <strong>{previewProject.title}</strong> is currently a placeholder. Update{' '}
                  <code className="px-1.5 py-0.5 rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] text-[12px]">
                    liveUrl
                  </code>{' '}
                  in{' '}
                  <code className="px-1.5 py-0.5 rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] text-[12px]">
                    src/data/portfolioData.js
                  </code>{' '}
                  when your live deployment is ready.
                </p>
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  className="px-4 py-[7px] rounded-[24px] bg-[#222834] text-[#ffffff] font-gt-m text-[14px] font-medium hover:bg-[#14171f] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
