'use client'

import { skills } from '@/data/site'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { Code2, Server, Wrench, Rocket } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { motion, useReducedMotion } from 'framer-motion'
import { FadeInUp, StaggerContainerScroll, StaggerItem, HoverLift, TapScale } from '@/components/ui/motion-primitives'

const skillCategories = [
  {
    titleKey: 'about.skills.frontend',
    icon: Code2,
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
    skills: skills.frontend,
  },
  {
    titleKey: 'about.skills.backend',
    icon: Server,
    color: 'text-green-400',
    bgColor: 'bg-green-400/10',
    skills: skills.backend,
  },
  {
    titleKey: 'about.skills.tools',
    icon: Wrench,
    color: 'text-orange-400',
    bgColor: 'bg-orange-400/10',
    skills: skills.tools,
  },
]

export function AboutSection() {
  const { t } = useLanguage()
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="about" className="py-20 lg:py-32 px-4 bg-muted/30 scroll-mt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left side - Bio */}
          <FadeInUp duration={0.6}>
            <div className="min-w-0">
              <h2 id="about-heading" className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
                {t('about.titleBefore')}
                <span className="text-primary">{t('about.titleHighlight')}</span>
              </h2>

              <StaggerContainerScroll staggerDelay={0.08} className="space-y-4">
                <StaggerItem>
                  <p className="text-lg text-muted-foreground">
                    {t('about.p1Before')}
                    <strong className="text-foreground">{t('about.p1Highlight')}</strong>
                    {t('about.p1After')}
                  </p>
                </StaggerItem>

                <StaggerItem>
                  <p className="text-lg text-muted-foreground">
                    {t('about.p2Before')}
                    <strong className="text-foreground">{t('about.p2Highlight1')}</strong>
                    {t('about.p2Middle1')}
                    <strong className="text-foreground">{t('about.p2Highlight2')}</strong>
                    {t('about.p2Middle2')}
                    <strong className="text-foreground">{t('about.p2Highlight3')}</strong>
                    {t('about.p2Middle3')}
                    <strong className="text-foreground">{t('about.p2Highlight4')}</strong>
                    {t('about.p2After')}
                  </p>
                </StaggerItem>

                <StaggerItem>
                  <p className="text-lg text-muted-foreground">
                    {t('about.p3Before')}
                    <strong className="text-foreground">{t('about.p3Highlight')}</strong>
                    {t('about.p3After')}
                  </p>
                </StaggerItem>

                <StaggerItem>
                  <div className="pt-4 flex flex-wrap gap-3">
                    {[
                      { key: 'hire', icon: Rocket, variant: 'secondary' as const },
                      { key: 'remote', icon: null, variant: 'outline' as const },
                      { key: 'freelance', icon: null, variant: 'outline' as const },
                    ].map((badge) => (
                      <TapScale key={badge.key} scale={0.95}>
                        <HoverLift lift={-3}>
                          <Badge variant={badge.variant} className="px-3 py-1">
                            {badge.icon && <badge.icon className="h-3 w-3 mr-1" aria-hidden="true" />}
                            {t(`about.badges.${badge.key}`)}
                          </Badge>
                        </HoverLift>
                      </TapScale>
                    ))}
                  </div>
                </StaggerItem>
              </StaggerContainerScroll>
            </div>
          </FadeInUp>

          {/* Right side - Skills */}
          <div className="space-y-8 min-w-0">
            <StaggerContainerScroll staggerDelay={0.12} className="space-y-6">
              {skillCategories.map((category) => (
                <StaggerItem key={category.titleKey}>
                  <HoverLift lift={-4}>
                    <div className="bg-card/50 border border-border/50 rounded-2xl p-6 backdrop-blur-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <motion.div
                          className={cn('p-3 rounded-xl', category.bgColor)}
                          whileHover={shouldReduceMotion ? undefined : { scale: 1.1, rotate: 6 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        >
                          <category.icon className={cn('h-6 w-6', category.color)} aria-hidden="true" />
                        </motion.div>
                        <h3 className="text-xl font-semibold">{t(category.titleKey)}</h3>
                      </div>
                      <ul className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <li key={skill}>
                            <Badge
                              variant="outline"
                              className="text-xs h-7 px-3 hover:-translate-y-0.5 hover:border-primary transition-all"
                            >
                              {skill}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </HoverLift>
                </StaggerItem>
              ))}
            </StaggerContainerScroll>

            <Separator className="my-4" />

            <StaggerContainerScroll staggerDelay={0.1}>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { value: '4+', label: 'about.stats.experience' },
                  { value: '20+', label: 'about.stats.projects' },
                  { value: '100%', label: 'about.stats.satisfaction' },
                ].map((stat) => (
                  <StaggerItem key={stat.label}>
                    <HoverLift lift={-6}>
                      <div className="p-6 rounded-2xl bg-card border border-border/50 text-center relative overflow-hidden group transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/15">
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative z-10">
                          <span className="text-4xl sm:text-5xl font-bold text-primary mb-2 block">
                            {stat.value}
                          </span>
                          <div className="text-sm text-muted-foreground">{t(stat.label)}</div>
                        </div>
                      </div>
                    </HoverLift>
                  </StaggerItem>
                ))}
              </div>
            </StaggerContainerScroll>
          </div>
        </div>
      </div>
    </section>
  )
}
