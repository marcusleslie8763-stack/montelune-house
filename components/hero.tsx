export function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <img
        src="/images/hero-lounge.png"
        alt="Candlelit interior of the Montelune House private casino lounge at night"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* warm nocturne wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/45 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent,oklch(0.16_0.026_25/0.7))]" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-5 pt-24 text-center sm:px-8">
        <span className="mb-6 text-[0.7rem] uppercase tracking-[0.5em] text-primary">
          Calgary &middot; Est. MMXXV
        </span>

        <h1 className="max-w-4xl text-balance font-serif text-5xl font-light leading-[1.05] text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          The night keeps
          <span className="block italic text-primary">better company.</span>
        </h1>

        <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          A members&apos; casino and nocturne resort where the gaming floor,
          the table, and the quiet all belong to the same evening.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#membership"
            className="rounded-full bg-primary px-8 py-3.5 text-xs uppercase tracking-[0.24em] text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Request an Evening
          </a>
          <a
            href="#gaming"
            className="rounded-full border border-border px-8 py-3.5 text-xs uppercase tracking-[0.24em] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Explore the House
          </a>
        </div>

        <div className="mt-20 flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground">
          <span className="h-px w-10 gold-hairline" />
          Open Dusk Till Dawn
          <span className="h-px w-10 gold-hairline" />
        </div>
      </div>
    </section>
  )
}
