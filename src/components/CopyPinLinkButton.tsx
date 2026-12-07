import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';

interface CopyPinLinkButtonProps {
  slug: string;
  title: string;
  alwaysVisible?: boolean;
}

export function copyTextToClipboard(text: string): Promise<void> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return fallbackCopy(text);
}

function fallbackCopy(text: string): Promise<void> {
  return new Promise((resolve) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch {
      // Ignore fallback copy failure in restricted contexts
    }
    document.body.removeChild(textarea);
    resolve();
  });
}

export function CopyPinLinkButton({
  slug,
  title,
  alwaysVisible = false,
}: CopyPinLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/?pick=${slug}`;
    await copyTextToClipboard(shareUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copy Pinterest pin link for ${title}`}
      aria-label={`Copy Pinterest link for ${title}`}
      className={`absolute top-2.5 right-2.5 z-10 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[#1F2421]/15 bg-[#FAF8F5]/95 px-2.5 text-[11px] font-semibold text-[#1F2421] shadow-sm backdrop-blur-sm transition-opacity duration-150 hover:border-[#2D4F3E] hover:text-[#2D4F3E] focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] ${
        alwaysVisible || copied
          ? 'opacity-100'
          : 'opacity-0 group-hover:opacity-100'
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#2D4F3E]" aria-hidden="true" />
          <span className="text-[#2D4F3E]">Copied</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          {alwaysVisible && <span>Copy Pin Link</span>}
        </>
      )}
    </button>
  );
}
