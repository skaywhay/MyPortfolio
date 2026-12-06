'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ExternalLink, Github, Code } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Project } from '@/data/projects'
import { useLanguage } from '@/context/LanguageContext'
import { withBasePath } from '@/lib/utils'
import { motion, useReducedMotion } from 'framer-motion'
import { HoverLift, TapScale } from '@/components/ui/motion-primitives'

interface ProjectCardProps {
  project: Project
  index?: number
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const { language, t } = useLanguage()
  const shouldReduceMotion = useReducedMotion()

  const summary =
    language === 'ru' && project.shortDescriptionRu
      ? project.shortDescriptionRu
      : project.shortDescription

  return (
    <motion.article
      className="h-full"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }
      }
    >
      <HoverLift lift={-6} className="h-full">
        <Card className="group h-full flex flex-col border-border/50 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 bg-card/50 backdrop-blur-sm relative overflow-hidden">
          <div className="relative aspect-video overflow-hidden bg-muted">
            {project.image ? (
              <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105">
                <Image
                  src={withBasePath(project.image)}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                <Code className="h-12 w-12 text-primary/30" aria-hidden="true" />
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          <CardContent className="p-5 pt-4 flex-1">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold tracking-tight line-clamp-2 break-words transition-colors group-hover:text-primary">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{summary}</p>
              </div>
              {project.featured && (
                <Badge variant="default" className="flex-shrink-0 mt-0.5 whitespace-nowrap">
                  {t('projects.featuredBadge')}
                </Badge>
              )}
            </div>

            <ul className="flex flex-wrap gap-1.5 mb-4" aria-label={t('projects.tagsLabel')}>
              {project.tags.slice(0, 5).map((tag) => (
                <li key={tag}>
                  <Badge
                    variant="outline"
                    className="text-xs border-border/50 hover:border-primary/50 hover:-translate-y-0.5 transition-all whitespace-nowrap"
                  >
                    {tag}
                  </Badge>
                </li>
              ))}
              {project.tags.length > 5 && (
                <li>
                  <Badge
                    variant="outline"
                    className="text-xs border-border/50 text-muted-foreground whitespace-nowrap"
                  >
                    +{project.tags.length - 5}
                  </Badge>
                </li>
              )}
            </ul>
          </CardContent>

          <CardFooter className="pt-0 pb-4 px-5 flex flex-wrap items-center gap-3 mt-auto">
            {project.liveUrl && (
              <TapScale scale={0.97}>
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center justify-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {t('projects.liveDemo')}
                    <span className="sr-only"> — {project.title}</span>
                  </span>
                </Link>
              </TapScale>
            )}
            {project.repoUrl && (
              <TapScale scale={0.97}>
                <Link
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center justify-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {t('projects.viewCode')}
                    <span className="sr-only"> — {project.title}</span>
                  </span>
                </Link>
              </TapScale>
            )}
          </CardFooter>
        </Card>
      </HoverLift>
    </motion.article>
  )
}
