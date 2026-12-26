import { AutomotiveBackdrop } from '@/components/automotive-backdrop'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Skills } from '@/components/skills'
import { Projects } from '@/components/projects'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="relative isolate min-h-dvh">
      <AutomotiveBackdrop />
      <SiteHeader />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
