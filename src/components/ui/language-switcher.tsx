'use client'

import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'
import { Globe } from 'lucide-react'
import { motion } from 'framer-motion'
import { HoverLift, TapScale } from '@/components/ui/motion-primitives'

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <HoverLift lift={-2}>
      <TapScale scale={0.95}>
        <button
          type="button"
          onClick={() => setLanguage(language === 'en' ? 'ru' : 'en')}
          className={cn(
            'relative flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-lg',
            'bg-secondary/50 border border-border/50',
            'text-sm font-medium text-foreground',
            'hover:bg-secondary transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
          )}
          aria-label={language === 'en' ? 'Switch to Russian' : 'Switch to English'}
        >
          <motion.span
            animate={{ rotate: language === 'en' ? 0 : 180 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="flex items-center justify-center"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
          </motion.span>
          <span className="inline">
            {language === 'en' ? 'EN' : 'RU'}
          </span>
        </button>
      </TapScale>
    </HoverLift>
  )
}
