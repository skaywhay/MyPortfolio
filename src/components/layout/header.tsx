'use client'

import * as React from 'react'
import Link from 'next/link'
import { Github, Menu, Send, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navItems, siteConfig } from '@/data/site'
import { LanguageSwitcher } from '@/components/ui/language-switcher'
import { useLanguage } from '@/context/LanguageContext'
import { motion } from 'framer-motion'
import { HoverLift, TapScale } from '@/components/ui/motion-primitives'

export function Header() {
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const { t } = useLanguage()

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  React.useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-colors duration-300',
        scrolled || mobileMenuOpen
          ? 'bg-background/90 backdrop-blur-md border-b border-border'
          : 'bg-transparent'
      )}
    >
      <motion.nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-label="Primary"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="flex h-16 items-center justify-between">
          <HoverLift lift={-2}>
            <TapScale scale={0.95}>
              <Link
                href="/"
                className="inline-flex items-center min-h-[44px] text-xl font-semibold tracking-tight"
                aria-label="SkyWhy home"
              >
                SkyWhy
              </Link>
            </TapScale>
          </HoverLift>

          <div className="hidden md:flex md:items-center md:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                className="group relative py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {t(`nav.${item.label.toLowerCase()}`)}
                <span className="absolute bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher />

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

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-nav" className="md:hidden border-t border-border py-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                {t(`nav.${item.label.toLowerCase()}`)}
              </Link>
            ))}
          </div>
        )}
      </motion.nav>
    </header>
  )
}
