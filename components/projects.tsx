import { Check, ClipboardCheck, FileSpreadsheet, type LucideIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

type Project = {
  tag: string
  title: string
  icon: LucideIcon
  tools: string[]
  summary: string
  highlights: string[]
}

const projects: Project[] = [
  {
    tag: 'Data Tracking',
    title: 'Monthly Spending Dashboard',
    icon: FileSpreadsheet,
    tools: ['Excel', 'Google Sheets'],
    summary:
      'An automated budget tracker that totals spending, flags categories that are close to or over budget, and visualizes where the money goes.',
    highlights: [
      'SUM and percentage formulas for automatic totals',
      'Conditional formatting alerts for near / over-budget categories',
      'Doughnut chart spending gauge',
      'Category comparison bar chart',
    ],
  },
  {
    tag: 'Automotive',
    title: 'Pre-Purchase Inspection (PPI) Checklist',
    icon: ClipboardCheck,
    tools: ['Inspection Guide', 'Diagnostics'],
    summary:
      'A practical, step-by-step guide for evaluating a used vehicle before purchase, written to be followed in the driveway or on the lift.',
    highlights: [
      'Fluid level and condition checks',
      'Tire tread depth and wear patterns',
      'Battery health testing',
      'OBD-II scan code review',
      'Undercarriage rust inspection',
    ],
  },
]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:px-8 md:py-24">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Work I've built"
          description="Two hands-on projects that combine my automotive training with organized, data-driven tracking."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border bg-card/90 shadow-lg shadow-background/60 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 bg-navy px-6 py-5 text-navy-foreground">
        <div className="flex size-12 items-center justify-center rounded-lg bg-navy-foreground/10">
          <Icon className="size-6" aria-hidden="true" />
        </div>
        <span className="rounded-full bg-navy-foreground px-3 py-1 text-xs font-semibold tracking-wide text-navy uppercase">
          {project.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6 md:p-8">
        <div className="flex flex-col gap-3">
          <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-primary text-balance">
            {project.title}
          </h3>
          <ul className="flex flex-wrap gap-2" aria-label="Tools">
            {project.tools.map((tool) => (
              <li
                key={tool}
                className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
              >
                {tool}
              </li>
            ))}
          </ul>
          <p className="leading-relaxed text-muted-foreground text-pretty">{project.summary}</p>
        </div>

        <ul className="flex flex-col gap-3 border-t pt-5">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                <Check className="size-3.5" aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
