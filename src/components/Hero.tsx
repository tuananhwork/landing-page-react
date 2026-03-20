export function Hero() {
  return (
    <section
      id="home"
      className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:items-center lg:gap-12"
    >
      <div className="space-y-6">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-200/80">
          Build Faster
        </p>

        <div className="space-y-4">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            A polished landing page foundation for your next launch.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-stone-300 sm:text-lg sm:leading-8">
            Ship a clean, modern marketing page with responsive layouts, crisp
            typography, and a clear path to action from the first screen.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-300/70 focus:ring-offset-2 focus:ring-offset-stone-950"
          >
            Get Started
          </a>
          <a
            href="#features"
            className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-stone-950"
          >
            Explore Features
          </a>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-linear-to-br from-white/10 via-white/5 to-amber-300/10 p-6 shadow-2xl shadow-black/30">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.5rem] border border-white/10 bg-stone-900/80 p-5 sm:col-span-2">
            <p className="text-sm uppercase tracking-[0.24em] text-amber-200/70">
              Ready to Launch
            </p>
            <p className="mt-3 text-2xl font-semibold text-white">
              Mobile-first structure that scales beautifully on larger screens.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.24em] text-stone-400">
              Layout
            </p>
            <p className="mt-3 text-lg font-medium text-white">Flexible sections</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.24em] text-stone-400">
              Style
            </p>
            <p className="mt-3 text-lg font-medium text-white">Modern visual rhythm</p>
          </div>
        </div>
      </div>
    </section>
  )
}
