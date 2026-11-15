import type { MetadataRoute } from 'next'
import { IS_PRODUCTION_DEPLOYMENT, SITE_URL } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: IS_PRODUCTION_DEPLOYMENT
      ? { userAgent: '*', allow: '/' }
      : { userAgent: '*', disallow: '/' },
    sitemap: new URL('/sitemap.xml', SITE_URL).toString(),
  }
}
