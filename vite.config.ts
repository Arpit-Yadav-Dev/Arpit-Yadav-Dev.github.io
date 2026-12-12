import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite'
import { profile } from './src/data/profile.ts'
import { seasons } from './src/data/seasons.ts'
import { site } from './src/data/site.ts'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Builds the <head> SEO and link-preview tags from src/data, so content is edited in one place.
 */
function siteMeta(): Plugin {
  const { seo, url } = site
  const image = new URL(seo.image, url).href
  const current = seasons.find((s) => s.period.endsWith('Present'))

  const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({
    tag: 'meta',
    attrs,
    injectTo: 'head',
  })

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: 'Full Stack Engineer',
    description: profile.about,
    url,
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Delhi NCR', addressCountry: 'IN' },
    sameAs: [profile.github, profile.linkedin],
    ...(current && { worksFor: { '@type': 'Organization', name: current.company } }),
    alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education.school },
    knowsAbout: ['OTT streaming', 'Smart TV apps', 'Video ad tech', 'Node.js', 'React'],
  }

  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      return {
        html: html.replace(/<title>.*<\/title>/, `<title>${escapeHtml(seo.title)}</title>`),
        tags: [
          meta({ name: 'description', content: seo.description }),
          { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
          meta({ property: 'og:type', content: 'profile' }),
          meta({ property: 'og:url', content: url }),
          meta({ property: 'og:site_name', content: profile.name }),
          meta({ property: 'og:title', content: seo.title }),
          meta({ property: 'og:description', content: seo.description }),
          meta({ property: 'og:image', content: image }),
          meta({ property: 'og:image:width', content: '1200' }),
          meta({ property: 'og:image:height', content: '630' }),
          meta({ property: 'og:image:alt', content: seo.imageAlt }),
          meta({ name: 'twitter:card', content: 'summary_large_image' }),
          meta({ name: 'twitter:title', content: seo.title }),
          meta({ name: 'twitter:description', content: seo.description }),
          meta({ name: 'twitter:image', content: image }),
          meta({ name: 'twitter:image:alt', content: seo.imageAlt }),
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify(person).replace(/</g, '\\u003c'),
            injectTo: 'head',
          },
        ],
      }
    },
  }
}

/**
 * Preloads the hashed font files the first screen needs (hero name and body text),
 * so text renders in its real font sooner and does not shift.
 */
function preloadFonts(names: string[]): Plugin {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        return Object.keys(ctx.bundle ?? {})
          .filter((file) => file.endsWith('.woff2') && names.some((n) => file.includes(n)))
          .map((file) => ({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'font',
              type: 'font/woff2',
              href: `/${file}`,
              crossorigin: '',
            },
            injectTo: 'head-prepend',
          }))
      },
    },
  }
}

// User site (arpit-yadav-dev.github.io) is served from the root, so base is '/'.
export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    siteMeta(),
    preloadFonts(['big-shoulders-display-latin', 'inter-tight-latin']),
  ],
})
