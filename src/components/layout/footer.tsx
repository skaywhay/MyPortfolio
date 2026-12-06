'use client'

import Link from 'next/link'
import { Github, Send } from 'lucide-react'
import { siteConfig } from '@/data/site'
import { Separator } from '@/components/ui/separator'
import { useLanguage } from '@/context/LanguageContext'
import { motion } from 'framer-motion'
import { FadeInUp, HoverLift, TapScale, Float } from '@/components/ui/motion-primitives'

export function Footer() {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-muted/50 relative overflow-hidden">
      {/* Subtle animated background */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-10" aria-hidden="true">
        <Float y={[-40, 40, -40]} duration={20} x={[-20, 20, -20]}>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        </Float>
        <Float y={[30, -30, 30]} duration={15} x={[15, -15, 15]}>
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
        </Float>
      </div>

      <motion.div
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 relative"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <FadeInUp duration={0.6}>
            <div className="space-y-4">
              <Link href="/" className="inline-block text-xl font-semibold tracking-tight">
                SkyWhy
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs">{t('footer.description')}</p>
              <div className="flex gap-2">
                <HoverLift lift={-3}>
                  <TapScale scale={0.9}>
                    <Link
                      href={siteConfig.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="GitHub"
                    >
                      <Github className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  </TapScale>
                </HoverLift>

                <HoverLift lift={-3}>
                  <TapScale scale={0.9}>
                    <Link
                      href={siteConfig.links.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="Telegram"
                    >
                      <Send className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  </TapScale>
                </HoverLift>
              </div>
            </div>
          </FadeInUp>

          {/* Navigation */}
          <FadeInUp delay={0.1} duration={0.6}>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                {t('footer.navigation')}
              </h3>
              <nav className="space-y-2" aria-label="Footer">
                {['projects', 'about', 'contact'].map((item) => (
                  <Link
                    key={item}
                    href={`/#${item}`}
                    className="block py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t(`nav.${item}`)}
                  </Link>
                ))}
              </nav>
            </div>
          </FadeInUp>

          {/* Skills */}
          <FadeInUp delay={0.2} duration={0.6}>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                {t('footer.skills')}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {['React', 'Next.js', 'TypeScript', 'Tailwind', 'Node.js', 'PostgreSQL'].map((skill) => (
                  <li
                    key={skill}
                    className="text-xs px-3 py-1.5 bg-secondary rounded-full text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </FadeInUp>

          {/* Contact */}
          <FadeInUp delay={0.3} duration={0.6}>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                {t('footer.contact')}
              </h3>
              <address className="not-italic space-y-2 text-sm text-muted-foreground">
                <a
                  href={siteConfig.links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-1 truncate hover:text-foreground transition-colors"
                >
                  {siteConfig.social.telegram}
                </a>
                <a
                  href={siteConfig.links.email}
                  className="block py-1 truncate hover:text-foreground transition-colors"
                >
                  {siteConfig.email}
                </a>
                <p className="text-xs text-muted-foreground/80 pt-1">{t('footer.openForFreelance')}</p>
              </address>
            </div>
          </FadeInUp>
        </div>

        <div className="my-8">
          <Separator />
        </div>

        <p className="text-center text-sm text-muted-foreground" suppressHydrationWarning>
          {t('footer.copyright', { year: currentYear.toString() })}
        </p>
      </motion.div>
    </footer>
  )
}
