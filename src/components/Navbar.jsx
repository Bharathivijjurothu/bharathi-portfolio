import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Github, Linkedin, Menu, X } from 'lucide-react';
import { navLinks, siteConfig } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-[#ffffff] border-b border-[#e5e7eb] transition-shadow duration-200 ${
        scrolled ? 'contra-nav-shadow' : ''
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-[1200px] mx-auto px-4 h-16 flex items-center justify-between gap-4"
      >
        {/* Left: Wordmark + Diamond Glyph */}
        <div className="flex items-center gap-8">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="inline-flex items-center gap-2 font-gt-l text-[18px] font-semibold tracking-[-0.02em] text-[#14171f]"
          >
            <span aria-hidden="true" className="text-[14px] text-[#222834]">
              ◆
            </span>
            <span>{siteConfig.wordmark.replace('.', '')}</span>
          </a>

          {/* Primary Text Links (Ink 16px medium) */}
          <ul className="hidden lg:flex items-center gap-6">
            {navLinks
              .filter((l) => !l.isAccent)
              .map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="font-gt-m text-[15px] font-medium text-[#14171f] hover:text-[#677084] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            <li>
              <a
                href="#ai-technologies"
                onClick={(e) => handleLinkClick(e, 'ai-technologies')}
                className="font-gt-m text-[15px] font-medium text-[#14171f] hover:text-[#677084] transition-colors"
              >
                AI Stack
              </a>
            </li>
          </ul>
        </div>

        {/* Right: Social Icons + Resume + Charcoal Pill Contact CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={siteConfig.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="w-9 h-9 rounded-[24px] border border-[#e5e7eb] bg-[#ffffff] flex items-center justify-center text-[#14171f] hover:bg-[#f5f6f9] transition-colors"
          >
            <Github className="w-4 h-4" strokeWidth={1.5} />
          </a>
          <a
            href={siteConfig.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="w-9 h-9 rounded-[24px] border border-[#e5e7eb] bg-[#ffffff] flex items-center justify-center text-[#14171f] hover:bg-[#f5f6f9] transition-colors"
          >
            <Linkedin className="w-4 h-4" strokeWidth={1.5} />
          </a>

          <a
            href={siteConfig.resumeUrl}
            download={siteConfig.resumeFileName}
            className="inline-flex items-center gap-1.5 px-4 py-[7px] rounded-[24px] border border-[#e5e7eb] bg-[#ffffff] font-gt-m text-[14px] font-medium text-[#14171f] hover:bg-[#f5f6f9] transition-colors"
          >
            <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="inline-flex items-center px-4 py-[7px] rounded-[24px] bg-[#222834] text-[#ffffff] font-gt-m text-[14px] font-medium contra-btn-shadow hover:bg-[#14171f] transition-colors"
          >
            Contact
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-[10px] border border-[#e5e7eb] bg-[#f5f6f9] text-[#14171f]"
        >
          {mobileOpen ? (
            <X className="w-4 h-4" strokeWidth={1.5} />
          ) : (
            <Menu className="w-4 h-4" strokeWidth={1.5} />
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-[#e5e7eb] bg-[#ffffff]"
          >
            <ul className="px-4 py-4 flex flex-col gap-2">
              {[...navLinks, { id: 'ai-technologies', label: 'AI Stack' }].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="block py-2 font-gt-m text-[15px] font-medium text-[#14171f]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 flex items-center gap-2">
                <a
                  href={siteConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-[24px] border border-[#e5e7eb] text-[14px] font-medium text-[#14171f]"
                >
                  <Github className="w-4 h-4" strokeWidth={1.5} />
                  <span>GitHub</span>
                </a>
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-[24px] border border-[#e5e7eb] text-[14px] font-medium text-[#14171f]"
                >
                  <Linkedin className="w-4 h-4" strokeWidth={1.5} />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li className="pt-1 flex items-center gap-2">
                <a
                  href={siteConfig.resumeUrl}
                  download={siteConfig.resumeFileName}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[24px] border border-[#e5e7eb] text-[14px] font-medium text-[#14171f]"
                >
                  <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Resume</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-[24px] bg-[#222834] text-[#ffffff] text-[14px] font-medium contra-btn-shadow"
                >
                  Contact
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
