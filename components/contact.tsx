import { ArrowUpRight, BriefcaseBusiness as Linkedin, Code as Github, Mail, type LucideIcon } from 'lucide-react'

const contacts: { icon: LucideIcon; label: string; value: string; href: string; external?: boolean }[] = [
  {
    icon: Mail,
    label: 'Email',
    value: 'your.email@example.com',
    href: 'mailto:your.email@example.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/your-profile',
    href: 'https://www.linkedin.com/in/your-profile',
    external: true,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/Jason-SF2704',
    href: 'https://github.com/Jason-SF2704',
    external: true,
  },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:px-8 md:py-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-semibold tracking-wider text-navy-foreground/60 uppercase">Contact</p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-balance md:text-4xl">
            {"Let's talk"}
          </h2>
          <p className="text-lg leading-relaxed text-navy-foreground/75 text-pretty">
            Open to entry-level automotive technician, maintenance, and fleet roles. Reach out any time.
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-3">
          {contacts.map(({ icon: Icon, label, value, href, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full items-center gap-4 rounded-xl border border-navy-foreground/15 p-5 transition-colors hover:bg-navy-foreground/5"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy-foreground text-navy">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm font-semibold">{label}</span>
                  <span className="truncate text-sm text-navy-foreground/70">{value}</span>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-navy-foreground/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
