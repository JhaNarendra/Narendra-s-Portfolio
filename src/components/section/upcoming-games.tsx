import { ArrowUpRight, Gamepad2, Sparkle } from "lucide-react";
import { DATA } from "@/data/resume";

export default function UpcomingGames() {
  return (
    <section
      aria-labelledby="upcoming-title"
      className="relative -mb-5 overflow-hidden rounded-2xl border border-emerald-300/25 bg-gradient-to-br from-slate-950 via-teal-950 to-emerald-800 px-5 py-5 text-white shadow-sm sm:px-7"
    >
      <div aria-hidden="true" className="absolute right-2 top-3 w-20 sm:right-6 sm:w-28">
        <Gamepad2 className="mx-auto size-14 -rotate-12 text-emerald-200 sm:size-16" strokeWidth={1.5} />
        <Sparkle className="absolute right-1 top-0 size-3 fill-amber-200 text-amber-200" />
        <Sparkle className="absolute bottom-0 left-0 size-2 fill-white" />
      </div>
      <div className="pr-16 sm:pr-28">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">
          Upcoming games
        </p>
        <h2 id="upcoming-title" className="mt-1 text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
          Coming to Google Play
        </h2>
      </div>
      {DATA.upcomingGames.length > 0 && (
        <ul className="mt-5 divide-y divide-white/15 border-t border-white/15">
          {DATA.upcomingGames.map(({ title, itchUrl }) => (
            <li key={title} className="flex flex-wrap items-center justify-between gap-3 py-3 font-medium last:pb-0">
              {title}
              {itchUrl ? (
                <a
                  href={itchUrl}
                  aria-label={`Play ${title} on itch.io`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-3 py-2 text-sm text-teal-950 hover:bg-white"
                >
                  Play on itch.io
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              ) : (
                <span className="text-sm text-emerald-100">Coming soon</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
