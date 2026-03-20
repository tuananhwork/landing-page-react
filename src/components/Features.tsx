type FeatureCard = {
  title: 'Responsive' | 'Fast' | 'Modern'
  copy: string
}

const featureCards: FeatureCard[] = [
  {
    title: 'Responsive',
    copy: 'Layouts adapt smoothly from phones to desktops so the page feels intentional on every screen size.',
  },
  {
    title: 'Fast',
    copy: 'Lean React components and utility-first styling keep the interface quick to load and easy to extend.',
  },
  {
    title: 'Modern',
    copy: 'Clean spacing, strong typography, and layered surfaces give the landing page a current, polished feel.',
  },
]

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-20">
      <div className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-200/80">
          Features
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Everything needed for a strong first impression.
        </h2>
        <p className="max-w-2xl text-base leading-7 text-stone-300">
          These core sections are structured to be easy to customize while
          staying clean, readable, and conversion-friendly.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {featureCards.map((feature) => (
          <article
            key={feature.title}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20"
          >
            <p className="text-sm uppercase tracking-[0.24em] text-amber-200/70">
              Core Benefit
            </p>
            <h3 className="mt-4 text-2xl font-semibold text-white">
              {feature.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-stone-300">{feature.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
