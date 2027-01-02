import type { MouseEvent } from 'react';
import { ArrowLeft } from 'lucide-react';

interface PageHeaderBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  backHref?: string;
  backLabel?: string;
  onNavigate: (path: string) => void;
}

export function PageHeaderBanner({
  eyebrow,
  title,
  subtitle,
  backHref = '/',
  backLabel = 'Back to Storefront',
  onNavigate,
}: PageHeaderBannerProps) {
  const handleBackClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(backHref);
  };

  return (
    <section className="border-b border-[#1F2421]/10 bg-[#EFECE6]/60 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <a
          href={backHref}
          onClick={handleBackClick}
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#2D4F3E] transition-colors hover:text-[#233F31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D4F3E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{backLabel}</span>
        </a>

        <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-[#B86B4B] uppercase">
          {eyebrow}
        </p>

        <h1 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1F2421] sm:text-5xl">
          {title}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#1F2421]/75 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
