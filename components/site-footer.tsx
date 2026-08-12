export function SiteFooter() {
  return (
    <footer className="bg-background pt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 border-b border-border/60 pb-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <span className="font-serif text-2xl tracking-[0.2em] text-foreground">
              MONTELUNE
            </span>
            <span className="ml-2 text-[0.6rem] tracking-[0.5em] text-primary">
              HOUSE
            </span>
            <p className="mt-5 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              A private casino and nocturne resort. Gaming, dining, and rest,
              kept for members and their guests.
            </p>
          </div>

          <FooterCol
            heading="The House"
            items={[
              ['The Floor', '#gaming'],
              ['Dining', '#dining'],
              ['Spa & Rest', '#retreat'],
              ['Membership', '#membership'],
            ]}
          />

          <div>
            <h4 className="mb-4 text-[0.7rem] uppercase tracking-[0.3em] text-primary">
              Visit
            </h4>
            <address className="not-italic text-sm leading-relaxed text-muted-foreground">
              1 Lunaire Court
              <br />
              Downtown Calgary, AB
              <br />
              <a
                href="mailto:office@montelunehouse.com"
                className="mt-3 inline-block text-foreground transition-colors hover:text-primary"
              >
                office@montelunehouse.com
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Montelune House. All rights
            reserved.
          </p>
          <div className="max-w-md text-pretty leading-relaxed">
            Please play responsibly. Must be 18+. If gambling stops being a
            game, help is available at{' '}
            <span className="text-foreground">1-866-332-2322</span> (AGLC).
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  heading,
  items,
}: {
  heading: string
  items: [string, string][]
}) {
  return (
    <div>
      <h4 className="mb-4 text-[0.7rem] uppercase tracking-[0.3em] text-primary">
        {heading}
      </h4>
      <ul className="space-y-3">
        {items.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
