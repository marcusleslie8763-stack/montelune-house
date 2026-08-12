const features = [
  {
    id: 'dining',
    kicker: 'The Table',
    title: 'Supper served past midnight',
    body: "A single tasting menu, changed nightly, plated for the hour when the city has gone quiet. Cellar-poured pairings and a maître d' who remembers.",
    image: '/images/dining.png',
    alt: 'A gourmet plated dish with red wine under warm candlelight',
    meta: ['Nightly tasting menu', 'Reserve cellar', 'Seats until 3am'],
  },
  {
    id: 'retreat',
    kicker: 'The Spa',
    title: 'Still water, warm stone',
    body: 'A candlelit bathing sanctuary for the hours after the floor. Soaking pools, hammam, and treatments drawn to melt the evening off you.',
    image: '/images/spa.png',
    alt: 'A candlelit luxury spa with a stone soaking tub and orchids',
    meta: ['Thermal circuit', 'Private hammam', 'Overnight recovery'],
  },
  {
    id: 'suites',
    kicker: 'The Suites',
    title: 'A room that keeps the dark',
    body: 'Skyline suites dressed in oxblood velvet and brass, blackout to the last seam, so morning arrives only when you allow it.',
    image: '/images/suite.png',
    alt: 'An opulent hotel suite at night overlooking a glittering skyline',
    meta: ['Skyline views', 'Blackout to dawn', 'Butler on call'],
  },
]

export function Retreat() {
  return (
    <section className="bg-grain bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto mb-20 max-w-2xl text-center">
          <span className="text-[0.7rem] uppercase tracking-[0.45em] text-primary">
            After Hours
          </span>
          <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl">
            The house does not end at the felt.
          </h2>
        </div>

        <div className="flex flex-col gap-24">
          {features.map((f, i) => (
            <article
              key={f.id}
              id={f.id}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div
                className={`overflow-hidden rounded-sm ${
                  i % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={f.image || '/placeholder.svg'}
                  alt={f.alt}
                  className="aspect-3/2 w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <span className="text-[0.7rem] uppercase tracking-[0.45em] text-primary">
                  {f.kicker}
                </span>
                <h3 className="mt-4 text-balance font-serif text-3xl font-light leading-tight text-foreground sm:text-4xl">
                  {f.title}
                </h3>
                <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
                <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
                  {f.meta.map((m) => (
                    <li
                      key={m}
                      className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-foreground/80"
                    >
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
