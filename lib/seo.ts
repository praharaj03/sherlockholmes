import type { Metadata } from 'next'

export const SITE_NAME = 'The Sherlock Holmes Archive'
export const SITE_DESCRIPTION = 'Explore Arthur Conan Doyle’s Sherlock Holmes novels and short stories with concise summaries, publication history, Baker Street details, and reference material.'

const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
export const SITE_URL = deploymentHost
  ? new URL(deploymentHost.startsWith('http') ? deploymentHost : `https://${deploymentHost}`)
  : new URL('http://localhost:3000')

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`
  const image = '/holmes-london.png'

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      url: path,
      images: [{ url: image, alt: 'A gaslit London street in the Sherlock Holmes archive' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [image],
    },
  }
}
