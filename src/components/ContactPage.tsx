import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { PageHeaderBanner } from './PageHeaderBanner';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Printable Art Sizing / Download Help');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Starlit Home] ${topic} — ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply Email: ${email}\nTopic: ${topic}\n\n${message}`
    );
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    window.location.href = buildMailtoHref();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1F2421]">
      <PageHeaderBanner
        eyebrow="Get in Touch"
        title="Contact Starlit Home"
        subtitle="Questions about frame ratios, PDF downloads, organization tips, or affiliate disclosures? Reach out anytime."
        onNavigate={onNavigate}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column: Direct Contact Details */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/75 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#2D4F3E] uppercase">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Direct Email</span>
              </div>
              <p className="mt-3 font-editorial text-xl font-semibold text-[#1F2421]">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="underline decoration-[#1F2421]/30 underline-offset-4 hover:text-[#2D4F3E]"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#1F2421]/75">
                We typically reply within 1–2 business days for digital download troubleshooting,
                print sizing questions, and general editorial inquiries.
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#1F2421]/20 bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#1F2421] transition-colors hover:border-[#1F2421]/40"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copiedEmail ? 'Email Copied' : 'Copy Email Address'}</span>
              </button>
            </div>

            <div className="rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/50 p-6">
              <h2 className="font-editorial text-xl font-semibold text-[#1F2421]">
                Follow &amp; Save Pins
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#1F2421]/75">
                Looking for inspiration from a specific kitchen reset board or printable wall trio?
                Browse all pinned edits on Pinterest.
              </p>
              <a
                href={SITE_CONFIG.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D4F3E] underline underline-offset-4 hover:text-[#233F31]"
              >
                <span>{SITE_CONFIG.pinterestHandle} on Pinterest</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Accessible Contact Form */}
          <div className="rounded-xl border border-[#1F2421]/10 bg-[#EFECE6]/60 p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-editorial text-2xl font-semibold text-[#1F2421]">
              Send a Message
            </h2>
            <p className="mt-1.5 text-sm text-[#1F2421]/75">
              Submitting prepares a pre-addressed message in your default email app.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1F2421]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Taylor"
                    className="mt-1.5 w-full rounded-lg border border-[#1F2421]/15 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#1F2421]/40 focus:border-[#2D4F3E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1F2421]">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-[#1F2421]/15 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#1F2421]/40 focus:border-[#2D4F3E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#1F2421]">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#1F2421]/15 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F2421] focus:border-[#2D4F3E] focus:outline-none"
                >
                  <option>Printable Art Sizing / Download Help</option>
                  <option>Product Recommendation Question</option>
                  <option>Editorial / Partnership Inquiry</option>
                  <option>Privacy or Legal Notice</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1F2421]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help with your space or digital printables?"
                  className="mt-1.5 w-full rounded-lg border border-[#1F2421]/15 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#1F2421]/40 focus:border-[#2D4F3E] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[#2D4F3E] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#233F31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
              >
                Open Email Draft
              </button>

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-[#2D4F3E]/30 bg-[#FAF8F5] p-3.5 text-xs leading-relaxed text-[#1F2421]/85"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2D4F3E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Email draft prepared for {SITE_CONFIG.contactEmail}.</p>
                    <p className="mt-1">
                      If your email app did not open automatically, click{' '}
                      <a href={buildMailtoHref()} className="font-semibold text-[#2D4F3E] underline">
                        send via default mail client
                      </a>{' '}
                      or copy {SITE_CONFIG.contactEmail} above.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
