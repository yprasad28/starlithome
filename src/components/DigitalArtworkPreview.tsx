import type { Product } from '../data/catalog';
import { CopyPinLinkButton } from './CopyPinLinkButton';

interface DigitalArtworkPreviewProps {
  type: NonNullable<Product['artworkType']>;
  slug?: string;
  title?: string;
  showCopyButton?: boolean;
  hideCopyButton?: boolean;
}

export function DigitalArtworkPreview({
  type,
  slug,
  title,
  showCopyButton = false,
  hideCopyButton = false,
}: DigitalArtworkPreviewProps) {
  const copyButton =
    !hideCopyButton && slug && title ? (
      <CopyPinLinkButton slug={slug} title={title} alwaysVisible={showCopyButton} />
    ) : null;

  if (type === 'pantry-reset-kit') {
    return (
      <div className="relative flex aspect-[2/3] w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-[#1F2421]/10 bg-[#E8E3D9] p-4 pb-9 sm:p-5 sm:pb-10">
        {copyButton}
        <div
          className="grid w-full max-w-[270px] grid-cols-2 gap-2.5 sm:gap-3"
          aria-hidden="true"
        >
          {/* Page 1: Checklist */}
          <div className="flex min-w-0 flex-col justify-between rounded-[3px] border border-[#1F2421]/15 bg-[#FAF8F5] p-2.5 shadow-xs">
            <div className="border-b border-[#1F2421]/10 pb-1 text-[8px] font-bold tracking-[0.08em] text-[#2D4F3E]">
              01 CHECKLIST
            </div>
            <div className="my-2 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 shrink-0 rounded-[1px] bg-[#2D4F3E]" />
                <span className="h-1 flex-1 rounded-full bg-[#1F2421]/20" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 shrink-0 rounded-[1px] bg-[#2D4F3E]" />
                <span className="h-1 w-4/5 rounded-full bg-[#1F2421]/15" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 shrink-0 rounded-[1px] border border-[#2D4F3E]/60" />
                <span className="h-1 w-3/4 rounded-full bg-[#1F2421]/15" />
              </div>
            </div>
            <div className="text-[7px] font-medium text-[#1F2421]/55">Zone Reset</div>
          </div>

          {/* Page 2: Shelf Plan */}
          <div className="flex min-w-0 -translate-y-1 flex-col justify-between rounded-[3px] border border-[#1F2421]/15 bg-[#FAF8F5] p-2.5 shadow-xs">
            <div className="border-b border-[#1F2421]/10 pb-1 text-[8px] font-bold tracking-[0.08em] text-[#B86B4B]">
              02 SHELF PLAN
            </div>
            <div className="my-2 grid grid-cols-2 gap-1">
              <div className="rounded-[2px] border border-[#2D4F3E]/30 bg-[#EFECE6] p-1 text-center text-[6px] font-semibold text-[#2D4F3E]">
                ZONE A
              </div>
              <div className="rounded-[2px] border border-[#B86B4B]/30 bg-[#EFECE6] p-1 text-center text-[6px] font-semibold text-[#B86B4B]">
                ZONE B
              </div>
              <div className="col-span-2 rounded-[2px] border border-[#1F2421]/15 bg-[#EFECE6]/70 py-0.5 text-center text-[6px] font-medium text-[#1F2421]/65">
                BULK &amp; DRY GOODS
              </div>
            </div>
            <div className="text-[7px] font-medium text-[#1F2421]/55">Layout Map</div>
          </div>

          {/* Page 3: Container Sizing */}
          <div className="flex min-w-0 flex-col justify-between rounded-[3px] border border-[#1F2421]/15 bg-[#FAF8F5] p-2.5 shadow-xs">
            <div className="border-b border-[#1F2421]/10 pb-1 text-[8px] font-bold tracking-[0.08em] text-[#2D4F3E]">
              03 SIZING
            </div>
            <div className="my-2 flex items-end justify-between gap-1.5 px-0.5">
              <div className="h-6 w-1/3 rounded-[2px] border border-[#2D4F3E]/40 bg-[#EFECE6]" />
              <div className="h-8 w-1/3 rounded-[2px] border border-[#2D4F3E]/50 bg-[#EFECE6]" />
              <div className="h-5 w-1/3 rounded-[2px] border border-[#B86B4B]/40 bg-[#EFECE6]" />
            </div>
            <div className="text-[7px] font-medium text-[#1F2421]/55">Bin Guide</div>
          </div>

          {/* Page 4: Labels */}
          <div className="flex min-w-0 -translate-y-1 flex-col justify-between rounded-[3px] border border-[#1F2421]/15 bg-[#FAF8F5] p-2.5 shadow-xs">
            <div className="border-b border-[#1F2421]/10 pb-1 text-[8px] font-bold tracking-[0.08em] text-[#B86B4B]">
              04 LABELS
            </div>
            <div className="my-2 grid grid-cols-2 gap-1">
              <span className="rounded-[2px] border border-[#1F2421]/15 bg-[#EFECE6]/80 py-0.5 text-center text-[6px] font-semibold tracking-wider text-[#1F2421]/80">
                OATS
              </span>
              <span className="rounded-[2px] border border-[#1F2421]/15 bg-[#EFECE6]/80 py-0.5 text-center text-[6px] font-semibold tracking-wider text-[#1F2421]/80">
                PASTA
              </span>
              <span className="rounded-[2px] border border-[#1F2421]/15 bg-[#EFECE6]/80 py-0.5 text-center text-[6px] font-semibold tracking-wider text-[#1F2421]/80">
                FLOUR
              </span>
              <span className="rounded-[2px] border border-[#1F2421]/15 bg-[#EFECE6]/80 py-0.5 text-center text-[6px] font-semibold tracking-wider text-[#1F2421]/80">
                RICE
              </span>
            </div>
            <div className="text-[7px] font-medium text-[#1F2421]/55">Print Labels</div>
          </div>

          {/* Page 5: Inventory */}
          <div className="flex min-w-0 flex-col justify-between rounded-[3px] border border-[#1F2421]/15 bg-[#FAF8F5] p-2.5 shadow-xs">
            <div className="border-b border-[#1F2421]/10 pb-1 text-[8px] font-bold tracking-[0.08em] text-[#2D4F3E]">
              05 INVENTORY
            </div>
            <div className="my-2 space-y-1.5">
              <div className="flex justify-between gap-1">
                <span className="h-1 w-2/3 rounded-full bg-[#1F2421]/20" />
                <span className="h-1 w-1/4 rounded-full bg-[#2D4F3E]/45" />
              </div>
              <div className="flex justify-between gap-1">
                <span className="h-1 w-3/5 rounded-full bg-[#1F2421]/15" />
                <span className="h-1 w-1/4 rounded-full bg-[#2D4F3E]/45" />
              </div>
              <div className="flex justify-between gap-1">
                <span className="h-1 w-2/3 rounded-full bg-[#1F2421]/15" />
                <span className="h-1 w-1/4 rounded-full bg-[#B86B4B]/50" />
              </div>
            </div>
            <div className="text-[7px] font-medium text-[#1F2421]/55">Staples Log</div>
          </div>

          {/* Page 6: Restock */}
          <div className="flex min-w-0 -translate-y-1 flex-col justify-between rounded-[3px] border border-[#1F2421]/15 bg-[#FAF8F5] p-2.5 shadow-xs">
            <div className="border-b border-[#1F2421]/10 pb-1 text-[8px] font-bold tracking-[0.08em] text-[#B86B4B]">
              06 RESTOCK
            </div>
            <div className="my-2 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#B86B4B]/70" />
                <span className="h-1 flex-1 rounded-full bg-[#1F2421]/18" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#2D4F3E]/70" />
                <span className="h-1 w-4/5 rounded-full bg-[#1F2421]/15" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#2D4F3E]/70" />
                <span className="h-1 w-3/4 rounded-full bg-[#1F2421]/15" />
              </div>
            </div>
            <div className="text-[7px] font-medium text-[#1F2421]/55">Weekly Sync</div>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#1F2421]/60"
        >
          6 PRINTABLE PAGES · INSTANT PDF
        </span>
      </div>
    );
  }

  if (type === 'botanical-prints') {
    return (
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-[#1F2421]/10 bg-[#E8E3D9] p-5">
        {copyButton}
        <div className="grid w-full max-w-[300px] grid-cols-3 gap-2.5" aria-hidden="true">
          {/* Print 1: Pressed Fern Frond */}
          <div className="flex flex-col items-center rounded-[2px] border-[3px] border-[#8A7356] bg-[#FAF8F5] p-1.5 shadow-sm">
            <svg viewBox="0 0 80 100" className="h-24 w-full">
              <rect width="80" height="100" fill="#EAE4D7" />
              <line x1="40" y1="84" x2="40" y2="20" stroke="#4D5D51" strokeWidth="1.8" />
              <path d="M40 30 Q28 24 23 30 Q31 35 40 32 Z" fill="#2D4F3E" opacity="0.85" />
              <path d="M40 30 Q52 24 57 30 Q49 35 40 32 Z" fill="#2D4F3E" opacity="0.85" />
              <path d="M40 43 Q25 37 19 44 Q29 49 40 46 Z" fill="#3E5F4E" opacity="0.85" />
              <path d="M40 43 Q55 37 61 44 Q51 49 40 46 Z" fill="#3E5F4E" opacity="0.85" />
              <path d="M40 57 Q26 51 21 58 Q30 63 40 60 Z" fill="#2D4F3E" opacity="0.8" />
              <path d="M40 57 Q54 51 59 58 Q50 63 40 60 Z" fill="#2D4F3E" opacity="0.8" />
              <text
                x="40"
                y="93"
                textAnchor="middle"
                fontSize="5"
                fill="#1F2421"
                opacity="0.55"
                letterSpacing="1"
              >
                DRYOPTERIS
              </text>
            </svg>
          </div>
          {/* Print 2: Wild Olive Branch */}
          <div className="flex -translate-y-1.5 flex-col items-center rounded-[2px] border-[3px] border-[#6A533B] bg-[#FAF8F5] p-1.5 shadow-sm">
            <svg viewBox="0 0 80 100" className="h-24 w-full">
              <rect width="80" height="100" fill="#F2EDE3" />
              <path
                d="M22 82 Q36 55 56 22"
                fill="none"
                stroke="#5A4B3C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <ellipse cx="32" cy="58" rx="7" ry="3.2" transform="rotate(-35 32 58)" fill="#58705E" />
              <ellipse cx="44" cy="48" rx="7.5" ry="3.2" transform="rotate(25 44 48)" fill="#2D4F3E" />
              <ellipse cx="40" cy="37" rx="7" ry="3" transform="rotate(-30 40 37)" fill="#58705E" />
              <ellipse cx="53" cy="31" rx="6.5" ry="2.8" transform="rotate(22 53 31)" fill="#2D4F3E" />
              <circle cx="38" cy="54" r="3" fill="#B86B4B" opacity="0.75" />
              <circle cx="48" cy="39" r="2.8" fill="#B86B4B" opacity="0.75" />
              <text
                x="40"
                y="93"
                textAnchor="middle"
                fontSize="5"
                fill="#1F2421"
                opacity="0.55"
                letterSpacing="1"
              >
                OLEA NO. 02
              </text>
            </svg>
          </div>
          {/* Print 3: Pressed Meadow Stem */}
          <div className="flex flex-col items-center rounded-[2px] border-[3px] border-[#8A7356] bg-[#FAF8F5] p-1.5 shadow-sm">
            <svg viewBox="0 0 80 100" className="h-24 w-full">
              <rect width="80" height="100" fill="#EAE4D7" />
              <path d="M40 82 Q38 56 42 26" fill="none" stroke="#4D4236" strokeWidth="1.4" />
              <path d="M40 56 Q28 48 25 36" fill="none" stroke="#4D4236" strokeWidth="1.1" />
              <path d="M40 48 Q52 40 56 30" fill="none" stroke="#4D4236" strokeWidth="1.1" />
              <circle cx="42" cy="24" r="5" fill="#C9A87C" opacity="0.85" />
              <circle cx="24" cy="35" r="4" fill="#B86B4B" opacity="0.7" />
              <circle cx="56" cy="29" r="4.2" fill="#C9A87C" opacity="0.85" />
              <text
                x="40"
                y="93"
                textAnchor="middle"
                fontSize="5"
                fill="#1F2421"
                opacity="0.55"
                letterSpacing="1"
              >
                HERBARIUM
              </text>
            </svg>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-2.5 text-[10px] font-semibold tracking-[0.12em] text-[#1F2421]/55"
        >
          6 PRINTS · 5 RATIOS · 300 DPI
        </span>
      </div>
    );
  }

  if (type === 'pantry-blueprint') {
    return (
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-[#1F2421]/10 bg-[#E8E3D9] p-5">
        {copyButton}
        <div
          aria-hidden="true"
          className="w-full max-w-[260px] rounded border border-[#1F2421]/15 bg-[#FAF8F5] p-4 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-[#1F2421]/10 pb-2">
            <span className="font-editorial text-xs font-semibold text-[#1F2421]">
              2027 Home Reset Map
            </span>
            <span className="text-[10px] font-medium tabular-nums text-[#2D4F3E]">
              12-Page PDF
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded border border-[#2D4F3E]/25 bg-[#EFECE6]/70 p-2">
              <div className="text-[9px] font-semibold text-[#2D4F3E]">ZONE A · EYE LEVEL</div>
              <div className="mt-1 space-y-1">
                <div className="h-1.5 w-4/5 rounded-full bg-[#1F2421]/15" />
                <div className="h-1.5 w-3/5 rounded-full bg-[#1F2421]/10" />
              </div>
            </div>
            <div className="rounded border border-[#B86B4B]/25 bg-[#EFECE6]/70 p-2">
              <div className="text-[9px] font-semibold text-[#B86B4B]">ZONE B · BULK BIN</div>
              <div className="mt-1 space-y-1">
                <div className="h-1.5 w-3/4 rounded-full bg-[#1F2421]/15" />
                <div className="h-1.5 w-2/3 rounded-full bg-[#1F2421]/10" />
              </div>
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between border-t border-[#1F2421]/10 pt-2 text-[9px] font-medium text-[#1F2421]/60">
            <span>✓ Container Sizing Chart</span>
            <span>✓ 36 Labels</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-[#1F2421]/10 bg-[#E8E3D9] p-5">
      {copyButton}
      <div
        aria-hidden="true"
        className="w-full max-w-[260px] rounded border border-[#1F2421]/15 bg-[#FAF8F5] p-4 shadow-sm"
      >
        <div className="flex items-center justify-between pb-2.5 text-[10px] font-medium text-[#1F2421]/60">
          <span>Zero-Drill Sofa Spacing</span>
          <span className="tabular-nums text-[#B86B4B]">2.5&quot; Gap</span>
        </div>
        <div className="grid grid-cols-3 items-center gap-2">
          <div className="flex aspect-[4/5] items-center justify-center rounded-[2px] border border-dashed border-[#2D4F3E]/60 bg-[#EFECE6]/70 text-[9px] font-semibold tabular-nums text-[#2D4F3E]">
            11×14
          </div>
          <div className="flex aspect-[4/5] items-center justify-center rounded-[2px] border border-dashed border-[#2D4F3E]/60 bg-[#EFECE6]/70 text-[9px] font-semibold tabular-nums text-[#2D4F3E]">
            11×14
          </div>
          <div className="flex aspect-[4/5] items-center justify-center rounded-[2px] border border-dashed border-[#2D4F3E]/60 bg-[#EFECE6]/70 text-[9px] font-semibold tabular-nums text-[#2D4F3E]">
            11×14
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="h-[1px] flex-1 bg-[#B86B4B]/40" />
          <span className="text-[9px] font-semibold tabular-nums text-[#B86B4B]">
            8&quot; ABOVE SOFA BACK
          </span>
          <div className="h-[1px] flex-1 bg-[#B86B4B]/40" />
        </div>
      </div>
    </div>
  );
}
