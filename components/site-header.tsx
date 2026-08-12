'use client'

import { useEffect, useState } from 'react'

const links = [
  { label: 'The Floor', href: '#gaming' },
  { label: 'Dining', href: '#dining' },
  { label: 'Spa & Rest', href: '#retreat' },
  { label: 'Membership', href: '#membership' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? 'border-b border-border/60 bg-background/85 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-serif text-xl tracking-[0.2em] text-foreground">
            MONTELUNE
          </span>
          <span className="text-[0.6rem] tracking-[0.55em] text-primary">
            HOUSE
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#membership"
          className="rounded-full border border-primary/60 px-5 py-2 text-[0.7rem] uppercase tracking-[0.22em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Reserve
        </a>
      </div>
    </header>
  )
}
