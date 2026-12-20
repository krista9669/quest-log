import { ArrowUpRight } from "lucide-react";

export default function VelocityPreview() {
  return (
    <section
      aria-labelledby="velocity-preview-title"
      className="mx-auto max-w-5xl px-4 pb-14 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-950/85 shadow-2xl shadow-cyan-950/20">
        <div className="flex flex-wrap items-start justify-between gap-4 p-5 sm:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
              Featured game · Play here
            </p>
            <h2
              id="velocity-preview-title"
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              VELOCITY
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              Choose a car and circuit, then race this low-poly Three.js arcade
              racer right here.
            </p>
          </div>

          <a
            href="/velocity/index.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
          >
            Open full screen
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>

        <iframe
          src="/velocity/index.html"
          title="Play VELOCITY, a 3D arcade racing game"
          allow="autoplay"
          allowFullScreen
          loading="lazy"
          className="block h-[520px] w-full border-y border-slate-700 bg-[#101820] sm:h-[640px]"
        />

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4 text-xs text-slate-400 sm:px-7">
          <span>
            <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-slate-200">W / ↑</kbd>{" "}
            accelerate
          </span>
          <span>
            <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-slate-200">S / ↓</kbd>{" "}
            brake
          </span>
          <span>
            <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-slate-200">A / D</kbd>{" "}
            steer
          </span>
          <span>
            <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-slate-200">Space</kbd>{" "}
            drift
          </span>
        </div>
      </div>
    </section>
  );
}
