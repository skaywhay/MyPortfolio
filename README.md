# Portfolio

Personal portfolio website built with Next.js 14, Tailwind CSS, and TypeScript. Inspired by Dovetail's design aesthetic.

## Features

- 🎨 **Dovetail-inspired dark design** — Clean, minimal aesthetic with blue accents
- 📱 **Fully responsive** — Works beautifully on all devices
- ⚡ **Fast & accessible** — Built with performance and accessibility in mind
- 🔧 **Easy to extend** — Add new projects by editing a single data file
- 🌙 **Dark mode by default** — Elegant dark theme with CSS variables
- 🎭 **Smooth animations** — CSS + Framer Motion powered transitions

## Featured Projects

| Project | Description | Tech Stack | Links |
|---------|-------------|------------|-------|
| **YT Deck** | Universal media downloader for 1800+ platforms (YouTube, VK, Rutube, TikTok, Twitch, etc.) with Material Design 3, byte-range trimming, and WebView2 desktop runtime | Python, Flask, yt-dlp, FFmpeg, Material Design 3, WebView2, JavaScript | [GitHub](https://github.com/skaywhay/ytapp) · [Releases](https://github.com/skaywhay/ytapp/releases) |
| **Сферум.Ассистент** | School document automation with VK Mini App integration, server-side PDF generation (Form 095/u) with official stamps and qualified e-signatures, dynamic QR verification | React 19, TypeScript, FastAPI, Python, Docker, VK Bridge, ReportLab, SQLite | [GitHub](https://github.com/skaywhay/spherum-assistant) |
| **Цифровой код: Навигатор IT-профессий** | Interactive career guidance platform for students with 6-step diagnostic quiz, gamification (XP, 8 simulators), Cyber-ID DevCard generator (Canvas), Web Audio API | HTML5, CSS3, Vanilla JS, Canvas API, Web Audio API, LocalStorage, SPA | [Live Demo](https://skaywhay.github.io/hakaton-cifrovoy-cod/) · [GitHub](https://github.com/skaywhay/hakaton-cifrovoy-cod) |
| **Factory Game** | Real-time factory management simulation for NTO with production lines, energy management, assembly chains, inflation mechanics | Unity, C#, .NET, URP, GameDev, Simulation | [GitHub](https://github.com/skaywhay/FactoryGame) |

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter (UI) + JetBrains Mono (code)
- **Icons**: Lucide React
- **Animations**: CSS + Framer Motion
- **Deployment**: Vercel (recommended) / GitHub Pages

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- pnpm (recommended) or npm

### Installation

```bash
# Navigate to the portfolio directory
cd portfolio

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the portfolio.

## Adding New Projects

Projects are managed in `src/data/projects.ts`. Simply add a new entry to the `projects` array:

```typescript
{
  id: 'project-5',           // Unique identifier
  title: 'Project Name',     // Display title
  description: 'Full description...',  // Long description
  shortDescription: 'Short summary',   // Card preview text
  image: '/projects/my-project.jpg',   // Optional: place in public/projects/
  tags: ['Next.js', 'TypeScript', 'Tailwind'],  // Technology tags
  liveUrl: 'https://demo.example.com',  // Optional live demo link
  repoUrl: 'https://github.com/you/repo',  // Optional GitHub link
  featured: true,            // Show in featured section
  order: 5,                  // Display order (lower = first)
}
```

### Project Images

1. Add your project screenshot to `public/projects/`
2. Reference it in the project data: `image: '/projects/your-image.jpg'`
3. Recommended size: 1200×800px (3:2 aspect ratio)

### Featured vs Regular Projects

- **Featured projects** (`featured: true`) appear in the "Featured Projects" section at the top
- **Regular projects** appear in the "More Projects" section below
- Both sections are sorted by the `order` field

## Customization

### Site Configuration

Edit `src/data/site.ts` to customize:
- Your name and title
- Contact links (GitHub, Telegram, Email, LinkedIn)
- Social handles
- Navigation items

### Colors & Theme

The design uses CSS variables defined in `src/app/globals.css`. Key colors:
- `--background`: Main background (#0a0a0a in dark)
- `--foreground`: Main text color
- `--primary`: Accent color (blue #0044ff)
- `--muted`: Subtle backgrounds
- `--border`: Border colors

### Fonts

Fonts are loaded via `next/font` in `src/app/layout.tsx`:
- **Inter** — UI text, headings
- **JetBrains Mono** — Code snippets, mono text

## Project Structure

```
portfolio/
├── public/
│   ├── projects/           # Project screenshots (SVG placeholders included)
│   ├── favicon.svg
│   ├── robots.txt
│   └── site.webmanifest
├── src/
│   ├── app/
│   │   ├── globals.css     # Global styles & CSS variables
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Home page
│   │   └── not-found.tsx   # 404 page
│   ├── components/
│   │   ├── features/       # Page sections
│   │   │   ├── hero.tsx
│   │   │   ├── projects-section.tsx
│   │   │   ├── about-section.tsx
│   │   │   └── contact-section.tsx
│   │   ├── layout/         # Layout components
│   │   │   ├── header.tsx
│   │   │   └── footer.tsx
│   │   └── ui/             # Reusable UI components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── badge.tsx
│   │       ├── separator.tsx
│   │       └── scroll-area.tsx
│   ├── data/
│   │   ├── projects.ts     # Project data (EDIT THIS TO ADD PROJECTS)
│   │   └── site.ts         # Site configuration
│   └── lib/
│       └── utils.ts        # Utility functions (cn, etc.)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── postcss.config.js
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy — no configuration needed

### GitHub Pages

The project is configured for Next.js static export (`output: 'export'`) and ships with a ready-to-use workflow in `.github/workflows/deploy.yml`:

1. Push the repository to GitHub (`main` or `master` branch)
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**
3. (Optional) Add a repository variable `NEXT_PUBLIC_CONTACT_ENDPOINT` (e.g. Formspree or Web3Forms URL) in **Settings → Secrets and variables → Actions → Variables** if you want the contact form to submit via HTTP instead of opening a prefilled `mailto:` draft

To test the static export locally for a project subpath:

```bash
NEXT_PUBLIC_BASE_PATH=/MyPortfolio NEXT_PUBLIC_SITE_URL=https://skaywhay.github.io/MyPortfolio npm run build
```

The static site will be generated in the `out/` directory.

### Other Platforms

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## Performance

- **Lighthouse Score**: 90+ across all metrics
- **Core Web Vitals**: Optimized
- **Images**: Next.js Image optimization
- **Fonts**: Self-hosted with `next/font`

## Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Focus management
- Color contrast (WCAG AA)
- Keyboard navigation
- Reduced motion support

## License

MIT License — feel free to use this as a template for your own portfolio.

## Credits

- Design inspired by [Dovetail](https://dovetail.com/)
- Icons by [Lucide](https://lucide.dev/)
- Fonts by [Google Fonts](https://fonts.google.com/)