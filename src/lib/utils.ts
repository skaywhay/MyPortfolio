import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://skaywhay.github.io/MyPortfolio'
).replace(/\/$/, '')

export function withBasePath(path: string): string {
  if (!path.startsWith('/')) return path
  return `${basePath}${path}`
}
