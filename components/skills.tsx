import { GraduationCap, HardHat, IdCard, Sheet, Wrench, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const items: { icon: LucideIcon; title: string; detail: string }[] = [
  {
    icon: GraduationCap,
    title: 'A.A.S. in Automotive Technology',
    detail: 'Associate in Applied Science, Bronx Community College.',
  },
  {
    icon: HardHat,
    title: 'OSHA 30 & OSHA 10',
    detail: 'Workplace safety certifications covering hazard awareness and compliance.',
  },
  {
    icon: IdCard,
    title: 'NY State Class D License',
    detail: 'Valid New York State driver’s license.',
  },
  {
    icon: Sheet,
    title: 'Excel & Google Sheets',
    detail: 'Formulas, conditional formatting, and visual dashboards.',
  },
  {
    icon: Wrench,
    title: 'Diagnostics & Maintenance',
    detail: 'Basic diagnostics, preventative maintenance, and hand / power tool safety.',
  },
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:px-8 md:py-24">
        <SectionHeading eyebrow="Skills & Certifications" title="What I bring to the shop" />

        <ul className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="flex flex-col gap-3 bg-card p-6 last:sm:col-span-2">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-primary">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
