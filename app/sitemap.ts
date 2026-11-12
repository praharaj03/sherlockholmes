import type { MetadataRoute } from 'next'
import { stories } from '@/lib/stories'
import { SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: '/', changeFrequency: 'weekly' as const, priority: 1 },
    { path: '/about', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: '/works', changeFrequency: 'weekly' as const, priority: 0.9 },
    { path: '/timeline', changeFrequency: 'monthly' as const, priority: 0.7 },
    { path: '/downloads', changeFrequency: 'monthly' as const, priority: 0.5 },
  ]

  return [
    ...pages.map(({ path, changeFrequency, priority }) => ({
      url: new URL(path, SITE_URL).toString(),
      changeFrequency,
      priority,
    })),
    ...stories.map(story => ({
      url: new URL(`/story/${story.slug}`, SITE_URL).toString(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
