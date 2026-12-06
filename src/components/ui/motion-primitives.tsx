'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import { forwardRef, type MouseEvent } from 'react'

const EASE_SMOOTH: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

export interface FadeInUpProps extends HTMLMotionProps<'div'> {
  delay?: number
  duration?: number
}

export const FadeInUp = forwardRef<HTMLDivElement, FadeInUpProps>(
  ({ children, className = '', delay = 0, duration = 0.6, ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    return (
      <motion.div
        ref={ref}
        className={className}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration, delay, ease: EASE_SMOOTH }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
FadeInUp.displayName = 'FadeInUp'

export interface StaggerContainerProps extends HTMLMotionProps<'div'> {
  staggerDelay?: number
}

export const StaggerContainer = forwardRef<HTMLDivElement, StaggerContainerProps>(
  ({ children, className = '', staggerDelay = 0.1, ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    return (
      <motion.div
        ref={ref}
        className={className}
        initial={shouldReduceMotion ? false : 'hidden'}
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
            },
          },
        }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
StaggerContainer.displayName = 'StaggerContainer'

export const StaggerContainerScroll = forwardRef<HTMLDivElement, StaggerContainerProps>(
  ({ children, className = '', staggerDelay = 0.1, ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    return (
      <motion.div
        ref={ref}
        className={className}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
            },
          },
        }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
StaggerContainerScroll.displayName = 'StaggerContainerScroll'

export const StaggerItem = forwardRef<HTMLDivElement, HTMLMotionProps<'div'>>(
  ({ children, className = '', ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    return (
      <motion.div
        ref={ref}
        className={className}
        variants={
          shouldReduceMotion
            ? {
                hidden: { opacity: 1, y: 0 },
                visible: { opacity: 1, y: 0 },
              }
            : {
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: EASE_SMOOTH },
                },
              }
        }
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
StaggerItem.displayName = 'StaggerItem'

export interface HoverLiftProps extends HTMLMotionProps<'div'> {
  lift?: number
}

export const HoverLift = forwardRef<HTMLDivElement, HoverLiftProps>(
  ({ children, className = '', lift = -8, ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    return (
      <motion.div
        ref={ref}
        className={className}
        whileHover={shouldReduceMotion ? undefined : { y: lift }}
        transition={{ duration: 0.25, ease: EASE_SMOOTH }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
HoverLift.displayName = 'HoverLift'

export interface TapScaleProps extends HTMLMotionProps<'div'> {
  scale?: number
}

export const TapScale = forwardRef<HTMLDivElement, TapScaleProps>(
  ({ children, className = '', scale = 0.97, ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    return (
      <motion.div
        ref={ref}
        className={className}
        whileTap={shouldReduceMotion ? undefined : { scale }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
TapScale.displayName = 'TapScale'

export interface FloatProps extends HTMLMotionProps<'div'> {
  y?: number[]
  x?: number[]
  duration?: number
}

export const Float = forwardRef<HTMLDivElement, FloatProps>(
  ({ children, className = '', y = [-10, 10, -10], x = [0, 0, 0], duration = 6, ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    return (
      <motion.div
        ref={ref}
        className={className}
        animate={shouldReduceMotion ? undefined : { y, x }}
        transition={shouldReduceMotion ? undefined : { duration, repeat: Infinity, ease: 'easeInOut' }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
Float.displayName = 'Float'

export interface RotateOnHoverProps extends HTMLMotionProps<'div'> {
  degrees?: number
}

export const RotateOnHover = forwardRef<HTMLDivElement, RotateOnHoverProps>(
  ({ children, className = '', degrees = 6, ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    return (
      <motion.div
        ref={ref}
        className={className}
        whileHover={shouldReduceMotion ? undefined : { rotate: degrees }}
        transition={{ duration: 0.3, ease: EASE_SMOOTH }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
RotateOnHover.displayName = 'RotateOnHover'

export interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
}

export const Reveal = forwardRef<HTMLDivElement, RevealProps>(
  ({ children, className = '', delay = 0, ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    return (
      <motion.div
        ref={ref}
        className={className}
        initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.8, delay, ease: EASE_SMOOTH }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
Reveal.displayName = 'Reveal'

export interface MagneticProps extends HTMLMotionProps<'button'> {
  strength?: number
}

export const Magnetic = forwardRef<HTMLButtonElement, MagneticProps>(
  ({ children, className = '', strength = 30, onMouseMove, onMouseLeave, ...props }, ref) => {
    const shouldReduceMotion = useReducedMotion()

    const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
      if (!shouldReduceMotion) {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        e.currentTarget.style.transform = `translate(${x / strength}px, ${y / strength}px)`
      }
      onMouseMove?.(e)
    }

    const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
      e.currentTarget.style.transform = 'translate(0, 0)'
      onMouseLeave?.(e)
    }

    return (
      <motion.button
        ref={ref}
        className={className}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        {...props}
      >
        {children}
      </motion.button>
    )
  }
)
Magnetic.displayName = 'Magnetic'

export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export const pageTransition = {
  type: 'tween',
  ease: EASE_SMOOTH,
  duration: 0.4,
}
