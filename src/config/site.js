/**
 * Site-wide settings. Edit these values — they flow through the whole website.
 *
 * GitHub Pages base path is configured in vite.config.js (and the deploy workflow).
 * Asset URLs should use `asset()` so they stay correct under any base path.
 */

export const site = {
  name: 'InfivioSolutions',
  legalName: 'InfivioSolutions',
  tagline: 'Imagine. Innovate. Infivio.',
  domain: 'https://infiviosolutions.com',
  title: 'InfivioSolutions | Intelligent Digital Products',
  description:
    'InfivioSolutions is an AI and technology company building intelligent digital products, customer platforms, and scalable software for a smarter future.',
  email: 'hello@infiviosolutions.com',
  address: 'PAF Road, Mianwali, Punjab, Pakistan',
  locale: 'en_US',
}

/** Prefix a public-folder path with the Vite base URL (GitHub Pages safe). */
export function asset(path) {
  const base = import.meta.env.BASE_URL || '/'
  const clean = String(path).replace(/^\//, '')
  return `${base}${clean}`
}

export function absoluteUrl(path = '/') {
  const origin = site.domain.replace(/\/$/, '')
  if (!path || path === '/') return `${origin}/`
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`
}
