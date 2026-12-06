#!/usr/bin/env node
/**
 * Helper script to add a new project to the portfolio.
 * Run with: node scripts/add-project.js
 * Or: pnpm add-project
 */

const fs = require('fs')
const path = require('path')

const projectsFile = path.join(__dirname, '../src/data/projects.ts')

function generateId(title) {
  return 'project-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function getNextOrder(orders) {
  const maxOrder = Math.max(...orders, 0)
  return maxOrder + 1
}

function parseProjectMetadata(content) {
  const match = content.match(/export const projects:\s*Project\[\]\s*=\s*\[([\s\S]*?)\r?\n\]/)
  if (!match) throw new Error('Could not parse projects array')

  const arrayBlock = match[1]
  const ids = Array.from(arrayBlock.matchAll(/\bid:\s*['"]([^'"]+)['"]/g), m => m[1])
  const orders = Array.from(arrayBlock.matchAll(/\border:\s*(\d+)/g), m => Number(m[1]))

  return { ids, orders }
}

function formatProject(project) {
  return `  {
    id: '${project.id}',
    title: '${project.title}',
    description: '${project.description}',
    shortDescription: '${project.shortDescription}',
    image: '${project.image}',
    tags: [${project.tags.map(t => `'${t}'`).join(', ')}],
    liveUrl: '${project.liveUrl}',
    repoUrl: '${project.repoUrl}',
    featured: ${project.featured},
    order: ${project.order},
  }`
}

function main() {
  console.log('Add New Project\n')

  const content = fs.readFileSync(projectsFile, 'utf-8')
  const { ids, orders } = parseProjectMetadata(content)

  console.log('Current projects:', ids.length)
  console.log('Next order:', getNextOrder(orders))
  console.log('\n--- Template ---\n')

  const template = {
    id: generateId('New Project'),
    title: 'New Project',
    description: 'Full description of the project...',
    shortDescription: 'Short summary for cards',
    image: '/projects/new-project.svg',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    liveUrl: 'https://demo.example.com',
    repoUrl: 'https://github.com/username/repo',
    featured: false,
    order: getNextOrder(orders),
  }

  console.log(formatProject(template))
  console.log('\n--- Instructions ---')
  console.log('1. Copy the template above')
  console.log('2. Edit src/data/projects.ts')
  console.log('3. Add the new project object to the projects array')
  console.log('4. Add a project image to public/projects/')
  console.log('5. Run pnpm dev to see changes')
}

main()
