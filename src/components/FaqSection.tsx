import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#FAF8F5] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#B86B4B]">
            GOOD TO KNOW
          </p>
          <h2
            id="faq-heading"
            className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1F2421] sm:text-4xl"
          >
            Quick Answers Before You Shop
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#1F2421]/12 border-y border-[#1F2421]/12">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#2D4F3E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
                >
                  <span className="font-editorial text-lg font-semibold text-[#1F2421] sm:text-xl">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#2D4F3E] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="pb-5 pr-8 text-sm leading-relaxed text-[#1F2421]/75 sm:text-[15px]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
