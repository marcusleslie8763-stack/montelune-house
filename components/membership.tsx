'use client'

import { useState } from 'react'

export function Membership() {
  const [sent, setSent] = useState(false)

  return (
    <section
      id="membership"
      className="relative overflow-hidden border-y border-border/60 bg-card py-24 sm:py-32"
    >
      <div className="absolute inset-x-0 top-0 h-px gold-hairline" />
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <span className="text-[0.7rem] uppercase tracking-[0.45em] text-primary">
            Membership
          </span>
          <h2 className="mt-5 text-balance font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl">
            The door opens
            <span className="italic text-primary"> by request.</span>
          </h2>
          <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Montelune House keeps a small membership. Leave your details and the
            membership office will write to you about an introductory evening.
          </p>

          <dl className="mt-10 space-y-5">
            {[
              ['Initiation', 'By invitation or referral'],
              ['The House', 'Downtown Calgary, Alberta'],
              ['Hours', 'Dusk till dawn, nightly'],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex justify-between border-b border-border/50 pb-3"
              >
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {k}
                </dt>
                <dd className="font-serif text-lg text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-sm border border-border/70 bg-background/60 p-7 sm:p-9">
          {sent ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
              <span className="mb-4 h-px w-12 gold-hairline" />
              <p className="font-serif text-2xl text-primary">
                Your request is received.
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                The membership office will be in touch discreetly within three
                evenings.
              </p>
            </div>
          ) : (
            <form
              className="flex flex-col gap-5"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <Field label="Full name" name="name" type="text" />
              <Field label="Email" name="email" type="email" />
              <Field label="Referred by (optional)" name="referral" type="text" required={false} />
              <label className="flex flex-col gap-2">
                <span className="text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                  A note to the house
                </span>
                <textarea
                  name="note"
                  rows={3}
                  className="resize-none rounded-sm border border-input bg-transparent px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                  placeholder="Preferred evenings, occasions, tastes..."
                />
              </label>
              <button
                type="submit"
                className="mt-2 rounded-full bg-primary px-8 py-3.5 text-xs uppercase tracking-[0.24em] text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                Request an Evening
              </button>
              <p className="text-center text-[0.65rem] leading-relaxed text-muted-foreground">
                Must be 18 or older. Membership is discretionary.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type,
  required = true,
}: {
  label: string
  name: string
  type: string
  required?: boolean
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="rounded-sm border border-input bg-transparent px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </label>
  )
}
