const tables = [
  { name: 'Blackjack', note: 'Eight-deck shoe, hand-dealt' },
  { name: 'Baccarat', note: 'Punto banco, no commission' },
  { name: 'European Roulette', note: 'Single zero, private wheel' },
  { name: 'Poker Room', note: "Hold'em & Omaha, nightly" },
  { name: 'High-Limit Salon', note: 'By invitation only' },
]

export function Gaming() {
  return (
    <section id="gaming" className="relative bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="overflow-hidden rounded-sm">
              <img
                src="/images/gaming-table.png"
                alt="An oxblood-felt blackjack table lit by warm candlelight"
                className="aspect-4/5 w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-sm border border-primary/50 bg-background/90 px-6 py-4 backdrop-blur sm:block">
              <p className="font-serif text-3xl text-primary">37</p>
              <p className="text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
                Tables in play
              </p>
            </div>
          </div>

          <div>
            <span className="text-[0.7rem] uppercase tracking-[0.45em] text-primary">
              The Floor
            </span>
            <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl">
              Every table set for
              <span className="italic text-primary"> the long game.</span>
            </h2>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Dealers who know your name. Stakes that suit the room, not the
              crowd. The floor stays unhurried by design so the evening can
              take its own shape.
            </p>

            <ul className="mt-10 divide-y divide-border/60 border-t border-border/60">
              {tables.map((t) => (
                <li
                  key={t.name}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <span className="font-serif text-xl text-foreground">
                    {t.name}
                  </span>
                  <span className="text-right text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    {t.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
