import React from 'react';
import { Github, Linkedin } from 'lucide-react';
import { navLinks, siteConfig } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { contact } = siteConfig;

  const handleScroll = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#f5f6f9] border-t border-[#e5e7eb] py-12">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#e5e7eb]">
          {/* Wordmark + Diamond Glyph */}
          <div className="max-w-sm">
            <a
              href="#home"
              onClick={(e) => handleScroll(e, 'home')}
              className="inline-flex items-center gap-2 font-gt-l text-[18px] font-semibold tracking-[-0.02em] text-[#14171f]"
            >
              <span aria-hidden="true" className="text-[14px] text-[#222834]">
                ◆
              </span>
              <span>{siteConfig.wordmark.replace('.', '')}</span>
            </a>
            <p className="mt-2 font-gt-m text-[14px] text-[#677084] leading-[1.5]">
              {siteConfig.tagline}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-gt-m text-[13px] text-[#373f51]">
              <a
                href={`mailto:${contact.email}`}
                className="hover:text-[#14171f] transition-colors"
              >
                {contact.email}
              </a>
              <a
                href={contact.phoneHref}
                className="hover:text-[#14171f] transition-colors"
              >
                +91 {contact.phone}
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleScroll(e, link.id)}
                    className="font-gt-m text-[14px] font-medium text-[#677084] hover:text-[#14171f] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#ai-technologies"
                  onClick={(e) => handleScroll(e, 'ai-technologies')}
                  className="font-gt-m text-[14px] font-medium text-[#677084] hover:text-[#14171f] transition-colors"
                >
                  AI Stack
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.resumeUrl}
                  download={siteConfig.resumeFileName}
                  className="font-gt-m text-[14px] font-medium text-[#677084] hover:text-[#14171f] transition-colors"
                >
                  Resume
                </a>
              </li>
            </ul>
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-9 h-9 rounded-[24px] border border-[#e5e7eb] bg-[#ffffff] flex items-center justify-center text-[#14171f] hover:bg-[#f5f6f9] transition-colors"
            >
              <Github className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-9 h-9 rounded-[24px] border border-[#e5e7eb] bg-[#ffffff] flex items-center justify-center text-[#14171f] hover:bg-[#f5f6f9] transition-colors"
            >
              <Linkedin className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-gt-m text-[12px] text-[#677084]">
          <p>Designed &amp; Built with care by Bharathi.</p>
          <p>&copy; {currentYear} {siteConfig.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
