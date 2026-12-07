import { PAIN_POINTS } from '../data/catalog';

export function PainPoints() {
  return (
    <section
      aria-labelledby="pain-points-heading"
      className="border-y border-[#1F2421]/10 bg-[#EFECE6] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B86B4B]">
              WHY WE CURATE
            </p>
            <h2
              id="pain-points-heading"
              className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1F2421] sm:text-4xl"
            >
              Sound Familiar?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#1F2421]/70">
            Real homes rarely have walk-in pantries or unlimited decor budgets. Every link below
            solves one of these three frustrations directly.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {PAIN_POINTS.map((item) => (
            <article
              key={item.number}
              className="flex flex-col justify-between rounded-xl border border-[#1F2421]/10 bg-[#FAF8F5] p-6 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <span className="font-editorial text-sm font-semibold tabular-nums text-[#B86B4B]">
                  {item.number}
                </span>
                <h3 className="mt-3 font-editorial text-xl font-semibold leading-snug text-[#1F2421]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#1F2421]/75">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
