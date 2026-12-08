export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] py-20 text-white sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{ background: 'radial-gradient(ellipse at top right, rgba(124,58,237,0.35), transparent 60%)' }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-accent-light)]">New Season</p>
        <h1 className="mx-auto max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">Quiet essentials, built to last.</h1>
        <p className="mx-auto mt-5 max-w-lg text-white/70">
          Considered apparel, footwear, and accessories &mdash; designed with fewer, better things in mind.
        </p>
        <a
          href="#shop"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--color-ink)] transition-transform hover:-translate-y-0.5"
        >
          Shop the Collection
        </a>
      </div>
    </section>
  )
}
