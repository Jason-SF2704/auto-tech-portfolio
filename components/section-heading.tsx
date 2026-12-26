export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <p className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">{eyebrow}</p>
      <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-primary text-balance md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>
      ) : null}
    </div>
  )
}
