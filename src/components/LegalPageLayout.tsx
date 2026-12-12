import React, { useEffect, useLayoutEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Mail,
  ShieldCheck,
  FileText,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon, WHATSAPP_NUMBERS } from './WhatsAppUI';

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  content: React.ReactNode;
}

interface LegalPageLayoutProps {
  badgeLabel: string;
  title: string;
  highlightedTitle: string;
  subtitle: string;
  lastUpdated: string;
  canonicalPath: string;
  documentTitle: string;
  metaDescription: string;
  sections: LegalSection[];
  siblingPage: {
    label: string;
    href: string;
    description: string;
    onNavigate: () => void;
  };
  onNavigateHome: (sectionId?: string) => void;
  onOpenContact: (service?: string) => void;
  icon?: 'privacy' | 'terms';
}

export const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({
  badgeLabel,
  title,
  highlightedTitle,
  subtitle,
  lastUpdated,
  canonicalPath,
  documentTitle,
  metaDescription,
  sections,
  siblingPage,
  onNavigateHome,
  onOpenContact,
  icon = 'privacy',
}) => {
  // Pin scroll to top immediately on mount / route switch
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 20);

    return () => clearTimeout(timer);
  }, [canonicalPath]);

  // Sync document title, meta description, and canonical link
  useEffect(() => {
    document.title = documentTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute('content', metaDescription);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical ? canonical.getAttribute('href') : '';
    if (canonical) {
      canonical.setAttribute('href', `https://bloodydevelopers.vercel.app${canonicalPath}`);
    }

    return () => {
      document.title = 'Bloody Developer — Business Software Products & Custom Engineering';
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
      if (canonical && prevCanonical) {
        canonical.setAttribute('href', prevCanonical);
      }
    };
  }, [documentTitle, metaDescription, canonicalPath]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const BadgeIcon = icon === 'privacy' ? ShieldCheck : FileText;

  return (
    <div className="w-full min-h-screen bg-[#070e17] text-[#f5f7fa] pt-8 sm:pt-12 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 xl:px-10 relative overflow-x-clip">
      {/* Ambient Background Glows */}
      <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-[#ff2638]/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-[#0c2444]/20 rounded-full blur-[160px] pointer-events-none" />

      <div className="w-full relative z-10">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 sm:mb-8 flex items-center gap-2 text-[12px] sm:text-[13px] text-[#8e9cae]"
        >
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <span className="text-white/30">/</span>
          <span className="text-[#ff2638] font-semibold">
            {title} {highlightedTitle}
          </span>
        </nav>

        {/* Page Header */}
        <header className="mb-10 sm:mb-12 pb-8 border-b border-white/10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff2638]/10 border border-[#ff2638]/25 text-[#ff2638] text-[11px] sm:text-[12px] font-bold tracking-[0.2em] uppercase mb-3.5">
            <BadgeIcon className="w-3.5 h-3.5" />
            <span>{badgeLabel}</span>
          </div>

          <h1 className="text-[28px] xs:text-[34px] sm:text-[44px] lg:text-[50px] font-extrabold text-white tracking-tight leading-[1.15]">
            {title}{' '}
            <span className="text-[#ff2638] drop-shadow-[0_0_24px_rgba(255,38,56,0.6)]">
              {highlightedTitle}
            </span>
          </h1>

          <p className="mt-3 sm:mt-4 text-[13.5px] xs:text-[14.5px] sm:text-[16.5px] text-[#8e9cae] max-w-4xl leading-relaxed">
            {subtitle}
          </p>

          {/* Metadata Pills */}
          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3 text-[11.5px] xs:text-[12px]">
            <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/90 font-mono">
              Entity: <strong className="text-white">Bloody Developer</strong>
            </span>
            <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#ff2638]" />
              <span>Last Updated: {lastUpdated}</span>
            </span>
            <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#ff2638]" />
              <span>Rourkela, Odisha, India</span>
            </span>
          </div>
        </header>

        {/* Two-Column Content: Sticky Quick Index + Legal Clauses */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-start">
          {/* Left Sticky Table of Contents */}
          <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 space-y-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#0a1420]/90 border border-white/10 shadow-lg">
              <div className="text-[11px] font-bold tracking-[0.18em] text-[#ff2638] uppercase mb-3">
                Document Index
              </div>
              <nav aria-label="Document sections" className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-[12.5px] sm:text-[13px] text-[#a5b3c4] hover:text-white hover:bg-white/5 transition-colors flex items-baseline gap-2.5 cursor-pointer group"
                  >
                    <span className="font-mono text-[11px] text-[#ff2638] font-semibold shrink-0">
                      {section.number}
                    </span>
                    <span className="group-hover:translate-x-0.5 transition-transform leading-snug">
                      {section.title}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Sibling Legal Document Cross-Link */}
            <a
              href={siblingPage.href}
              onClick={(e) => {
                e.preventDefault();
                siblingPage.onNavigate();
              }}
              className="block p-4 sm:p-5 rounded-2xl bg-[#0a1420]/80 hover:bg-[#0e1d30] border border-white/10 hover:border-[#ff2638]/40 transition-all group"
            >
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#ff2638] mb-1">
                Related Legal Document
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-bold text-white group-hover:text-[#ff2638] transition-colors">
                  {siblingPage.label}
                </span>
                <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-[#ff2638] group-hover:translate-x-1 transition-all shrink-0" />
              </div>
              <p className="text-[12px] text-[#8e9cae] mt-1.5 leading-relaxed">
                {siblingPage.description}
              </p>
            </a>
          </aside>

          {/* Right Main Clauses */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-5 sm:space-y-6">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="p-5 sm:p-7 rounded-2xl bg-[#0a1420]/85 border border-white/10 hover:border-white/15 transition-colors shadow-md"
              >
                <div className="flex items-baseline gap-3 mb-3 pb-2.5 border-b border-white/8">
                  <span className="font-mono text-[12px] sm:text-[13px] font-bold text-[#ff2638] px-2 py-0.5 rounded bg-[#ff2638]/10 border border-[#ff2638]/20">
                    {section.number}
                  </span>
                  <h2
                    id={`${section.id}-heading`}
                    className="text-[18px] sm:text-[21px] font-bold text-white leading-snug"
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="text-[13.5px] sm:text-[14.5px] text-[#b4c0cf] leading-relaxed space-y-3">
                  {section.content}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* Bottom Legal Inquiry Banner */}
        <section
          aria-labelledby="legal-contact-banner"
          className="mt-12 sm:mt-16 p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#0d1c2e] via-[#0a1420] to-[#16070d] border border-white/12 shadow-[0_16px_50px_rgba(0,0,0,0.8)] flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-center md:text-left space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#ff2638] uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LEGAL &amp; COMPLIANCE DESK</span>
            </div>
            <h2
              id="legal-contact-banner"
              className="text-[20px] xs:text-[24px] sm:text-[28px] font-extrabold text-white"
            >
              Questions About Our Policies or Enterprise NDAs?
            </h2>
            <p className="text-[13px] sm:text-[14px] text-[#8e9cae]">
              Reach out to our team for custom master service agreements, data processing addendums, or compliance clarifications.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3 text-[12px] text-[#cbd5e1]">
              <a
                href="mailto:bloodydevelopers@gmail.com"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#ff2638]" />
                <span>bloodydevelopers@gmail.com</span>
              </a>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {WHATSAPP_NUMBERS.map((wa) => (
                  <a
                    key={wa.id}
                    href={wa.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-white hover:text-[#25D366] transition-colors font-medium text-[11.5px]"
                    title={`Chat with ${wa.label} on WhatsApp`}
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{wa.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onOpenContact(`${title} ${highlightedTitle} Inquiry`)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#ff2638] hover:bg-[#e01f30] text-white text-[13.5px] font-bold px-6 py-3 rounded-xl shadow-[0_0_24px_rgba(255,38,56,0.5)] transition-all cursor-pointer active:scale-97 min-h-12"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
