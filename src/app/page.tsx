import { Hero } from '@/components/features/hero'
import { ProjectsSection } from '@/components/features/projects-section'
import { AboutSection } from '@/components/features/about-section'
import { ContactSection } from '@/components/features/contact-section'

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
    </>
  )
}