import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { contactData, siteConfig } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const { contact } = siteConfig;

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (!form.message.trim()) {
      nextErrors.message = 'Please write a short message.';
    } else if (form.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedData({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
  };

  const buildMailtoHref = () => {
    if (!submittedData) return '#';
    const recipient = contact.email;
    const body = `Hi Bharathi,\n\n${submittedData.message}\n\nBest regards,\n${submittedData.name} (${submittedData.email})`;
    return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
      submittedData.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(contact.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyDraft = async () => {
    if (!submittedData) return;
    const text = `Subject: ${submittedData.subject}\nFrom: ${submittedData.name} <${submittedData.email}>\n\n${submittedData.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <section id="contact" className="bg-[#ffffff] py-16 border-t border-[#e5e7eb]">
      <div className="max-w-[1200px] mx-auto px-4">
        <SectionHeader
          eyebrow="07 · Connect"
          title={contactData.heading}
          subtitle={contactData.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-3"
          >
            {/* Email Card */}
            <div className="rounded-[4px] bg-[#f5f6f9] border border-[#e5e7eb] p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] flex items-center justify-center text-[#14171f] shrink-0">
                  <Mail className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <p className="font-gt-m text-[12px] text-[#677084]">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="block font-gt-m text-[14px] font-medium text-[#14171f] hover:underline truncate"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[24px] bg-[#ffffff] border border-[#e5e7eb] font-gt-m text-[12px] font-medium text-[#14171f] hover:bg-[#f5f6f9] cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="rounded-[4px] bg-[#f5f6f9] border border-[#e5e7eb] p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] flex items-center justify-center text-[#14171f] shrink-0">
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <p className="font-gt-m text-[12px] text-[#677084]">
                    Phone
                  </p>
                  <a
                    href={contact.phoneHref}
                    className="block font-gt-m text-[14px] font-medium text-[#14171f] hover:underline truncate"
                  >
                    +91 {contact.phone}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copy phone number"
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[24px] bg-[#ffffff] border border-[#e5e7eb] font-gt-m text-[12px] font-medium text-[#14171f] hover:bg-[#f5f6f9] cursor-pointer"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[4px] bg-[#f5f6f9] border border-[#e5e7eb] hover:border-[#14171f] p-4 flex items-center justify-between gap-3 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] flex items-center justify-center text-[#14171f] shrink-0">
                  <Linkedin className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <p className="font-gt-m text-[12px] text-[#677084]">
                    LinkedIn
                  </p>
                  <span className="block font-gt-m text-[14px] font-medium text-[#14171f] truncate">
                    {contact.linkedinLabel}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#677084] group-hover:text-[#14171f] shrink-0" strokeWidth={1.5} />
            </a>

            {/* GitHub Card */}
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[4px] bg-[#f5f6f9] border border-[#e5e7eb] hover:border-[#14171f] p-4 flex items-center justify-between gap-3 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] flex items-center justify-center text-[#14171f] shrink-0">
                  <Github className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <p className="font-gt-m text-[12px] text-[#677084]">
                    GitHub
                  </p>
                  <span className="block font-gt-m text-[14px] font-medium text-[#14171f] truncate">
                    {contact.githubLabel}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#677084] group-hover:text-[#14171f] shrink-0" strokeWidth={1.5} />
            </a>
          </motion.div>

          {/* Right Column: Contact Form with 10px Mist Inputs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-7 rounded-[4px] bg-[#ffffff] border border-[#e5e7eb] p-6"
          >
            {submittedData ? (
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[32px] bg-[#f5f6f9] border border-[#e5e7eb] font-gt-m text-[12px] font-medium text-[#14171f]">
                  <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Message Validated</span>
                </span>

                <div>
                  <h3 className="font-gt-l text-[23px] font-medium text-[#14171f]">
                    Ready to send via your email app
                  </h3>
                  <p className="mt-1.5 font-gt-m text-[14px] text-[#677084] leading-[1.5]">
                    This portfolio runs as a static frontend with no backend email server
                    connected yet. Open your email client below or copy the message directly.
                  </p>
                </div>

                <div className="rounded-[10px] bg-[#f5f6f9] border border-[#e5e7eb] p-4 space-y-1.5 font-gt-m text-[14px]">
                  <p className="text-[#677084]">
                    <span className="font-medium text-[#14171f]">To:</span> {contact.email}
                  </p>
                  <p className="text-[#677084]">
                    <span className="font-medium text-[#14171f]">Subject:</span>{' '}
                    {submittedData.subject}
                  </p>
                  <p className="pt-2 text-[#14171f] whitespace-pre-line">
                    {submittedData.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 px-4 py-[7px] rounded-[24px] bg-[#222834] text-[#ffffff] font-gt-m text-[14px] font-medium contra-btn-shadow hover:bg-[#14171f] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Open in Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-4 py-[7px] rounded-[24px] bg-[#ffffff] border border-[#e5e7eb] font-gt-m text-[14px] font-medium text-[#14171f] hover:bg-[#f5f6f9] cursor-pointer"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Copied Message</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="font-gt-m text-[14px] font-medium text-[#677084] hover:text-[#14171f] cursor-pointer"
                  >
                    Write another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-gt-m text-[12px] text-[#677084] mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`w-full px-4 py-3 rounded-[10px] bg-[#f5f6f9] border font-gt-m text-[14px] text-[#14171f] placeholder:text-[#9ba2b0] focus:outline-none focus:bg-[#ffffff] transition-colors ${
                        errors.name
                          ? 'border-[#ff5a5e]'
                          : 'border-[#e5e7eb] focus:border-[#14171f]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 flex items-center gap-1 font-gt-m text-[12px] text-[#ff5a5e]">
                        <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-gt-m text-[12px] text-[#677084] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-[10px] bg-[#f5f6f9] border font-gt-m text-[14px] text-[#14171f] placeholder:text-[#9ba2b0] focus:outline-none focus:bg-[#ffffff] transition-colors ${
                        errors.email
                          ? 'border-[#ff5a5e]'
                          : 'border-[#e5e7eb] focus:border-[#14171f]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 font-gt-m text-[12px] text-[#ff5a5e]">
                        <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-gt-m text-[12px] text-[#677084] mb-1.5"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Opportunity, collaboration, or project inquiry"
                    className={`w-full px-4 py-3 rounded-[10px] bg-[#f5f6f9] border font-gt-m text-[14px] text-[#14171f] placeholder:text-[#9ba2b0] focus:outline-none focus:bg-[#ffffff] transition-colors ${
                      errors.subject
                        ? 'border-[#ff5a5e]'
                        : 'border-[#e5e7eb] focus:border-[#14171f]'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1 flex items-center gap-1 font-gt-m text-[12px] text-[#ff5a5e]">
                      <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-gt-m text-[12px] text-[#677084] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me a little about what you'd like to build or discuss..."
                    className={`w-full px-4 py-3 rounded-[10px] bg-[#f5f6f9] border font-gt-m text-[14px] text-[#14171f] placeholder:text-[#9ba2b0] focus:outline-none focus:bg-[#ffffff] transition-colors resize-y ${
                      errors.message
                        ? 'border-[#ff5a5e]'
                        : 'border-[#e5e7eb] focus:border-[#14171f]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 flex items-center gap-1 font-gt-m text-[12px] text-[#ff5a5e]">
                      <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center px-4 py-[7px] rounded-[24px] bg-[#222834] text-[#ffffff] font-gt-m text-[14px] font-medium contra-btn-shadow hover:bg-[#14171f] transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>

                  <span className="font-gt-m text-[12px] text-[#9ba2b0]">
                    Prepares an email draft with instant mailto support.
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
