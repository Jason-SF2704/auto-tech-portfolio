export function SiteFooter() {
  return (
    <footer className="border-t bg-background/80 text-foreground backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <p>{`© ${new Date().getFullYear()} Jason Santos`}</p>
        <p className="opacity-70">Bronx, NY · Automotive Technology</p>
      </div>
    </footer>
  )
}
