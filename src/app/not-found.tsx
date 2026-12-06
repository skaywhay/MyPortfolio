'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Home, RotateCw } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { useLanguage } from '@/context/LanguageContext'
import { motion, useReducedMotion } from 'framer-motion'
import { StaggerContainer, StaggerItem, HoverLift, TapScale, Float } from '@/components/ui/motion-primitives'

export default function NotFound() {
  const { t } = useLanguage()
  const router = useRouter()
  const shouldReduceMotion = useReducedMotion()

  const handleGoBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back()
    } else {
      router.push('/')
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-20" aria-hidden="true">
        <Float y={[-60, 60, -60]} duration={20} x={[-30, 30, -30]}>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        </Float>
        <Float y={[40, -40, 40]} duration={15} x={[20, -20, 20]}>
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
        </Float>
        <Float y={[20, -20, 20]} duration={10} x={[-10, 10, -10]}>
          <div className="absolute top-1/2 left-1/2 w-48 h-48 rounded-full bg-primary/5 blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </Float>
      </div>

      <motion.div
        className="text-center relative z-10"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Animated 404 numbers */}
        <div className="mb-6 relative">
          <h1 className="text-8xl sm:text-9xl font-bold text-primary/20">404</h1>

          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="text-8xl sm:text-9xl font-bold bg-gradient-to-r from-primary via-primary/60 to-primary bg-clip-text text-transparent">
              404
            </div>
          </div>
        </div>

        <StaggerContainer staggerDelay={0.08}>
          <StaggerItem>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-4">{t('notFound.title')}</h2>
          </StaggerItem>

          <StaggerItem>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto text-lg">
              {t('notFound.description')}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <HoverLift lift={-4}>
                <TapScale scale={0.97}>
                  <Link href="/" className={buttonVariants({ size: 'lg', className: 'gap-3 group' })}>
                    <Home className="h-5 w-5" aria-hidden="true" />
                    <span>{t('notFound.goHome')}</span>
                  </Link>
                </TapScale>
              </HoverLift>

              <HoverLift lift={-4}>
                <TapScale scale={0.97}>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={handleGoBack}
                    className="gap-3 group"
                  >
                    <RotateCw
                      className="h-5 w-5 transition-transform duration-500 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                    <span>{t('notFound.goBack')}</span>
                  </Button>
                </TapScale>
              </HoverLift>
            </div>
          </StaggerItem>

          <StaggerItem>
            <nav
              aria-label={t('notFound.quickLinksTitle')}
              className="mt-10 p-5 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm max-w-md mx-auto"
            >
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
                {t('notFound.quickLinksTitle')}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
                <Link href="/#projects" className="text-primary hover:underline">
                  {t('nav.projects')}
                </Link>
                <Link href="/#about" className="text-primary hover:underline">
                  {t('nav.about')}
                </Link>
                <Link href="/#contact" className="text-primary hover:underline">
                  {t('nav.contact')}
                </Link>
              </div>
            </nav>
          </StaggerItem>
        </StaggerContainer>
      </motion.div>
    </div>
  )
}
