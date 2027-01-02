import type { MouseEvent } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { CURATION_PILLARS } from '../data/catalog';
import { SITE_CONFIG } from '../data/site';
import { PageHeaderBanner } from './PageHeaderBanner';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const handleLink = (path: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1F2421]">
      <PageHeaderBanner
        eyebrow="About Starlit Home"
        title="Calm, Practical Organization & Cozy Neutral Living."
        subtitle="We help renters, small-space apartment dwellers, and busy parents transform cluttered kitchens and blank walls into restorative spaces without remodeling."
        onNavigate={onNavigate}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/70 p-6 sm:p-8">
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421] sm:text-3xl">
              Who Runs Starlit Home
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1F2421]/80 sm:text-base">
              {SITE_CONFIG.brandName} ({SITE_CONFIG.handle}) is an independent home styling, small-space
              organization, and printable art studio serving readers across the United States, UK,
              Canada, and Australia. Every guide, shelf layout checklist, and printable art trio we
              publish is designed for real apartments, narrow pantries, and rental leases—places
              where you want warm character without drilling permanent fixtures or overspending.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#1F2421]/80 sm:text-base">
              Alongside our step-by-step home reset guides and digital printable kits on Gumroad,
              we curate a tight edit of third-party Amazon home and kitchen organizers chosen for
              practical materials like natural bamboo, airtight glass, matte steel, and woven linen.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421] sm:text-3xl">
              Our Curation Standards
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {CURATION_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/60 p-5"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#2D4F3E]">
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3>{pillar.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#1F2421]/75">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#1F2421]/10 bg-[#FAF8F5] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#B86B4B] uppercase">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Transparency &amp; Affiliate Relationships</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#1F2421]/80 sm:text-base">
              {SITE_CONFIG.amazonDisclosureFooter}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/guides"
                onClick={handleLink('/guides')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2D4F3E] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#233F31]"
              >
                <span>Read Our Home Guides</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={handleLink('/contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1F2421]/20 px-5 py-2.5 text-sm font-semibold text-[#1F2421] transition-colors hover:bg-[#EFECE6]"
              >
                <span>Contact Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
