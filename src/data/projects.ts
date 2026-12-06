export interface Project {
  id: string
  title: string
  description: string
  shortDescription: string
  shortDescriptionRu?: string
  image?: string
  tags: string[]
  liveUrl?: string
  repoUrl?: string
  featured: boolean
  order: number
}

export const projects: Project[] = [
  {
    id: 'ytapp',
    title: 'YT Deck',
    description:
      'Universal media downloader & stream processor for 1800+ platforms (YouTube, VK, Rutube, TikTok, Twitch, etc.). Built with yt-dlp, FFmpeg, Python/Flask, and Material Design 3 (Material You). Features byte-range trimming, real-time FFmpeg feedback, dynamic Monet color palettes, and WebView2 desktop runtime.',
    shortDescription: 'Universal media downloader for 1800+ platforms with Material Design 3',
    shortDescriptionRu: 'Универсальный загрузчик медиа с 1800+ платформ в стиле Material Design 3',
    image: '/projects/ytapp.svg',
    tags: ['Python', 'Flask', 'yt-dlp', 'FFmpeg', 'Material Design 3', 'WebView2', 'JavaScript'],
    liveUrl: 'https://github.com/skaywhay/ytapp/releases',
    repoUrl: 'https://github.com/skaywhay/ytapp',
    featured: true,
    order: 1,
  },
  {
    id: 'spherum-assistant',
    title: 'Сферум.Ассистент',
    description:
      'Web service for automating document management and extracurricular monitoring in the Сферум (VK) ecosystem. Features VK Mini App integration, server-side PDF generation (Form 095/u) with official stamps and qualified e-signatures, dynamic QR verification, RBAC with HMAC tokens, XSS/SQLi protection, rate limiting, and security headers. Built for "Идея фикс" hackathon.',
    shortDescription: 'School document automation with VK Mini App, PDF generation, and e-signatures',
    shortDescriptionRu: 'Автоматизация школьного документооборота: VK Mini App, PDF-генерация и ЭЦП',
    image: '/projects/spherum.svg',
    tags: ['React 19', 'TypeScript', 'FastAPI', 'Python', 'Docker', 'VK Bridge', 'ReportLab', 'SQLite'],
    repoUrl: 'https://github.com/skaywhay/spherum-assistant',
    featured: true,
    order: 2,
  },
  {
    id: 'hakaton-cifrovoy-cod',
    title: 'Цифровой код: Навигатор IT-профессий',
    description:
      'Interactive career guidance platform for 8-11 grade students. SPA with 6-step diagnostic quiz, weighted scoring algorithm matching 10 IT specializations, educational roadmaps, gamification (XP system, 8 interactive simulators), Cyber-ID DevCard generator (Canvas), Web Audio API synthesis, and strict 8pt design system. Built for "Цифровой код" hackathon.',
    shortDescription: 'IT career navigator with diagnostics, gamification, and interactive simulators',
    shortDescriptionRu: 'Навигатор IT-профессий с диагностикой, геймификацией и симуляторами',
    image: '/projects/hakaton.svg',
    tags: ['HTML5', 'CSS3', 'Vanilla JS', 'Canvas API', 'Web Audio API', 'LocalStorage', 'SPA'],
    liveUrl: 'https://skaywhay.github.io/hakaton-cifrovoy-cod/',
    repoUrl: 'https://github.com/skaywhay/hakaton-cifrovoy-cod',
    featured: true,
    order: 3,
  },
  {
    id: 'factory-game',
    title: 'Factory Game',
    description:
      'Real-time factory management simulation for NTO (National Technology Olympiad). Build production lines, manage energy, fulfill daily quotas, handle defects, and assemble complex products (gearboxes, drives, turbines). Features inflation mechanics, upgrade trees, and procedural 3D hall generation with Kenney Factory Kit. Unity/C#.',
    shortDescription: 'Factory simulation with production lines, energy management, and assembly chains',
    shortDescriptionRu: 'Симулятор завода: производственные линии, управление энергией и сборочные цепи',
    image: '/projects/factory.svg',
    tags: ['Unity', 'C#', '.NET', 'URP', 'GameDev', 'Simulation'],
    repoUrl: 'https://github.com/skaywhay/FactoryGame',
    featured: false,
    order: 4,
  },
  {
    id: 'forewelink',
    title: 'Forewelink',
    description: 'Simple landing page project.',
    shortDescription: 'Landing page',
    shortDescriptionRu: 'Лендинг-страница',
    image: '/projects/forewelink.svg',
    tags: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/skaywhay/forewelink',
    featured: false,
    order: 5,
  },
]

export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured).sort((a, b) => a.order - b.order)
}

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order)
}

export function getProjectById(id: string): Project | undefined {
  return projects.find(p => p.id === id)
}
