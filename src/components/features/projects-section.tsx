'use client'

import Link from 'next/link'
import { getFeaturedProjects, getAllProjects } from '@/data/projects'
import { siteConfig } from '@/data/site'
import { ProjectCard } from './project-card'
import { buttonVariants } from '@/components/ui/button'
import { Github } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { useLanguage } from '@/context/LanguageContext'
import { motion, useReducedMotion } from 'framer-motion'
import { FadeInUp, StaggerContainerScroll, StaggerItem, HoverLift } from '@/components/ui/motion-primitives'

export function ProjectsSection() {
  const { language, t } = useLanguage()
  const shouldReduceMotion = useReducedMotion()
  const featuredProjects = getFeaturedProjects()
  const allProjects = getAllProjects()
  const otherProjects = allProjects.filter((p) => !p.featured)

  const formatCount = (count: number) => {
    if (language === 'ru') {
      const mod10 = count % 10
      const mod100 = count % 100
      if (mod10 === 1 && mod100 !== 11) return `${count} ${t('projects.countOne')}`
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
        return `${count} ${t('projects.countFew')}`
      }
      return `${count} ${t('projects.countMany')}`
    }
    return `${count} ${count === 1 ? t('projects.countOne') : t('projects.countMany')}`
  }

  return (
    <section id="projects" className="py-20 lg:py-32 px-4 scroll-mt-16">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <FadeInUp duration={0.6}>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 id="projects-heading" className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              {t('projects.titleBefore')}
              <span className="text-primary">{t('projects.titleHighlight')}</span>
            </h2>
            <p className="text-lg text-muted-foreground">{t('projects.subtitle')}</p>
          </div>
        </FadeInUp>

        {/* Featured projects */}
        {featuredProjects.length > 0 && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibold">{t('projects.featuredTitle')}</h3>
              <span className="text-sm text-muted-foreground">
                {formatCount(featuredProjects.length)}
              </span>
            </div>

            <StaggerContainerScroll staggerDelay={0.08}>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project, index) => (
                  <StaggerItem key={project.id} className="h-full">
                    <ProjectCard project={project} index={index} />
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainerScroll>
          </motion.div>
        )}

        {/* Other projects */}
        {otherProjects.length > 0 && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
          >
            <Separator className="mb-12" />

            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibold">{t('projects.moreTitle')}</h3>
              <span className="text-sm text-muted-foreground">
                {formatCount(otherProjects.length)}
              </span>
            </div>

            <StaggerContainerScroll staggerDelay={0.08}>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {otherProjects.map((project, index) => (
                  <StaggerItem key={project.id} className="h-full">
                    <ProjectCard project={project} index={index + featuredProjects.length} />
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainerScroll>
          </motion.div>
        )}

        {/* View all button */}
        <FadeInUp delay={0.2} duration={0.6}>
          <div className="mt-16 text-center">
            <HoverLift lift={-4} className="inline-block">
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: 'outline', size: 'lg', className: 'group gap-2' })}
              >
                <Github
                  className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180"
                  aria-hidden="true"
                />
                <span>{t('projects.viewAll')}</span>
              </Link>
            </HoverLift>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
