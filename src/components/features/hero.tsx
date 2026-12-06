'use client'

import Link from 'next/link'
import { ArrowRight, Github, Send } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { siteConfig } from '@/data/site'
import { useLanguage } from '@/context/LanguageContext'
import { motion, useReducedMotion } from 'framer-motion'
import { FadeInUp, StaggerContainer, StaggerItem, Float, HoverLift } from '@/components/ui/motion-primitives'

export function Hero() {
  const { t } = useLanguage()
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 pt-12 pb-20 sm:pt-16"
    >
      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-30" aria-hidden="true">
        <Float y={[-80, 80, -80]} duration={20}>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        </Float>
        <Float y={[60, -60, 60]} duration={25} x={[-40, 40, -40]}>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        </Float>
        <Float y={[30, -30, 30]} duration={15} x={[20, -20, 20]}>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-primary/10 blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </Float>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Text content */}
          <div className="text-center lg:text-left min-w-0">
            <StaggerContainer staggerDelay={0.08}>
              <StaggerItem>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    {!shouldReduceMotion && (
                      <motion.span
                        className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"
                        animate={{ scale: [1, 1.8, 1], opacity: [0.75, 0, 0.75] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                  {t('hero.badge')}
                </div>
              </StaggerItem>

              <StaggerItem>
                <h1
                  id="hero-heading"
                  className="text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl font-bold tracking-tight leading-[1.12] mb-6 text-balance [hyphens:auto]"
                >
                  {t('hero.titleBefore')}
                  <span className="text-primary">{t('hero.titleHighlight')}</span>
                  {t('hero.titleAfter')}
                </h1>
              </StaggerItem>

              <StaggerItem>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10">
                  {t('hero.description')}
                </p>
              </StaggerItem>

              <StaggerItem>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <HoverLift lift={-4} className="w-full sm:w-auto">
                    <Link
                      href="#contact"
                      className={buttonVariants({ size: 'lg', className: 'group w-full sm:w-auto gap-2' })}
                    >
                      <span>{t('hero.ctaPrimary')}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </HoverLift>
                  <HoverLift lift={-4} className="w-full sm:w-auto">
                    <Link
                      href={siteConfig.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        size: 'lg',
                        variant: 'outline',
                        className: 'w-full sm:w-auto gap-2',
                      })}
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>{t('hero.ctaSecondary')}</span>
                    </Link>
                  </HoverLift>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <a
                      href={siteConfig.links.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1 hover:text-foreground transition-colors"
                    >
                      {siteConfig.social.telegram}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <a
                      href={siteConfig.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1 hover:text-foreground transition-colors"
                    >
                      {siteConfig.social.github}
                    </a>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>

          {/* Right side - Code card */}
          <div className="relative" aria-hidden="true">
            <Float y={[-16, 16, -16]} duration={8} x={[-8, 8, -8]}>
              <FadeInUp delay={0.2} duration={0.7}>
                <div className="relative aspect-square max-w-md mx-auto flex items-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/10 rounded-2xl blur-xl opacity-80" />
                  <HoverLift lift={-6} className="w-full">
                    <div className="relative rounded-2xl border border-border/50 bg-card/60 backdrop-blur-sm p-6 shadow-2xl">
                      <div className="space-y-4 font-mono text-sm">
                        <div className="text-muted-foreground break-words">
                          <span>{t('hero.codeComment1')}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1">
                          <span className="text-primary">{t('hero.codeConst')}</span>
                          <span className="text-yellow-400">{t('hero.codeStack')}</span>
                          <span className="text-muted-foreground">{t('hero.codeEquals')}</span>
                          <span className="text-green-400">{t('hero.codeBracket')}</span>
                        </div>
                        <div className="ml-4 flex flex-wrap gap-x-2 gap-y-1">
                          <span className="text-orange-400">{t('hero.tech1')},</span>
                          <span className="text-orange-400">{t('hero.tech2')},</span>
                          <span className="text-orange-400">{t('hero.tech3')},</span>
                          <span className="text-blue-400">{t('hero.tech4')},</span>
                          <span className="text-purple-400">{t('hero.tech5')},</span>
                          <span className="text-sky-400">{t('hero.tech6')},</span>
                          <span className="text-red-400">{t('hero.tech7')}</span>
                        </div>
                        <div className="ml-2">
                          <span className="text-green-400">{t('hero.codeCloseBracket')}</span>
                        </div>
                        <div className="text-muted-foreground pt-2 border-t border-border/50 break-words">
                          <span>{t('hero.codeComment2')}</span>
                        </div>
                      </div>
                    </div>
                  </HoverLift>
                </div>
              </FadeInUp>
            </Float>

            {/* Floating decorative elements */}
            <Float y={[-24, 24, -24]} duration={12} x={[12, -12, 12]}>
              <div className="pointer-events-none absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full blur-2xl" />
            </Float>
            <Float y={[20, -20, 20]} duration={10} x={[-16, 16, -16]}>
              <div className="pointer-events-none absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
            </Float>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={shouldReduceMotion ? undefined : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <svg className="h-6 w-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  )
}
