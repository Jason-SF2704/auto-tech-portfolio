import { ArrowRight, MapPin } from 'lucide-react'

const credentials = [
  'A.A.S. Automotive Technology',
  'OSHA 30 & OSHA 10',
  'NY State Class D License',
]

export function Hero() {
  return (
    <section id="top" className="bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pt-16 pb-20 md:px-8 md:pt-24 md:pb-28">
        <p className="flex items-center gap-2 text-sm text-navy-foreground/70">
          <MapPin className="size-4" aria-hidden="true" />
          Bronx, New York
        </p>

        <div className="flex max-w-3xl flex-col gap-6">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl leading-tight font-extrabold tracking-tight text-balance md:text-6xl">
            Automotive technician focused on safe, well-documented work.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-pretty text-navy-foreground/80">
            {"I'm Jason Santos, a recent Automotive Technology graduate from Bronx Community College. I work on maintenance, diagnostics, and safety compliance, and I track the details in clean spreadsheets so nothing gets missed."}
          </p>
        </div>

        <ul className="flex flex-wrap gap-2" aria-label="Credentials">
          {credentials.map((item) => (
            <li
              key={item}
              className="rounded-md border border-navy-foreground/20 px-3 py-1.5 text-sm text-navy-foreground/90"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-navy-foreground px-5 py-3 text-sm font-semibold text-navy transition-opacity hover:opacity-90"
          >
            View projects
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-navy-foreground/30 px-5 py-3 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy-foreground/10"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}
