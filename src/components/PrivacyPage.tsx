import type { MouseEvent } from 'react';
import { SITE_CONFIG } from '../data/site';
import { PageHeaderBanner } from './PageHeaderBanner';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  const handleLink = (path: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1F2421]">
      <PageHeaderBanner
        eyebrow="Legal & Trust"
        title="Privacy Policy"
        subtitle={`Effective ${SITE_CONFIG.policyEffectiveDate} — How Starlit Home handles site traffic, cookies, affiliate disclosures, and third-party checkout links.`}
        onNavigate={onNavigate}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-[#1F2421]/80 sm:px-6 sm:text-base lg:px-8">
          <div className="rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/70 p-6 sm:p-7">
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421]">
              1. Overview &amp; Scope
            </h2>
            <p className="mt-3">
              Starlit Home ({SITE_CONFIG.siteUrl}) provides curated home organization recommendations,
              original editorial guides, and links to original printable wall art and digital reset
              kits. This Privacy Policy explains how limited information is processed when you browse
              our pages or click outbound links.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421]">
              2. Intended Audience (Adults &amp; Parents 18+)
            </h2>
            <p>
              Starlit Home is intended for adults, homeowners, renters, and parents aged 18 years
              or older. We do not market to or knowingly collect personally identifiable information
              from children under 13 (or under the applicable age of digital consent in your region).
              If you believe a minor has submitted contact details to us, please write to{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-semibold text-[#2D4F3E] underline"
              >
                {SITE_CONFIG.contactEmail}
              </a>{' '}
              so we can promptly delete the correspondence.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421]">
              3. Site Hosting, Analytics &amp; Cookies
            </h2>
            <p>
              Starlit Home is hosted as a static web application on Cloudflare Pages. Standard web
              hosting infrastructure may log non-identifying technical metadata (such as browser type,
              referring URL, approximate country/region, and timestamp) strictly to deliver pages
              securely and protect against abuse. We do not sell personal browsing histories or run
              intrusive third-party behavioral ad trackers directly on this site.
            </p>
            <p>
              When you select category filters (such as Small Kitchen or Printable Wall Art) or open
              a specific product pick, that state may appear in your browser address bar so pin links
              can be bookmarked and shared cleanly.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421]">
              4. Amazon Associates Program &amp; Affiliate Links
            </h2>
            <p>
              <strong>{SITE_CONFIG.amazonDisclosureExact}</strong> Starlit Home is a participant in
              the Amazon Services LLC Associates Program, an affiliate advertising program designed to
              provide a means for sites to earn advertising fees by advertising and linking to
              Amazon.com.
            </p>
            <p>
              When you click a labeled <strong>(paid link)</strong> to view a third-party product on
              Amazon, Amazon may place a referral cookie in your browser in accordance with its own
              Privacy Notice to record qualifying purchases for up to Amazon’s standard attribution
              window. Any purchase transaction, pricing, shipping, or return request is handled
              exclusively by Amazon.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421]">
              5. Gumroad Digital Checkout &amp; Delivery
            </h2>
            <p>
              Our original printable wall art sets and kitchen organization PDFs are sold and
              delivered through Gumroad (<code>starlithome.gumroad.com</code>). When you choose to
              purchase a digital download, payment processing, receipt delivery, and buyer privacy
              controls are governed by Gumroad’s Terms and Privacy Policy. Starlit Home does not store
              your payment card numbers.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421]">
              6. Contact &amp; Updates
            </h2>
            <p>
              If you have privacy questions, correction requests, or legal inquiries, please email{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-semibold text-[#2D4F3E] underline"
              >
                {SITE_CONFIG.contactEmail}
              </a>{' '}
              or visit our{' '}
              <a
                href="/contact"
                onClick={handleLink('/contact')}
                className="font-semibold text-[#2D4F3E] underline"
              >
                Contact page
              </a>
              . We may update this Privacy Policy periodically as our catalog and tools grow.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
