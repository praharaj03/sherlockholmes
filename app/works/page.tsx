import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = createPageMetadata(
  'Works',
  'Browse Arthur Conan Doyle’s Sherlock Holmes novels, 56 original short stories, related writing, and concise summaries for every catalogued entry.',
  '/works',
)
import { WorksCatalogue } from '@/components/works-catalogue'

export default function WorksPage() {
  return (
    <main className="editorial-page works-page">
      <SiteHeader />
      <section className="page-hero compact-hero">
        <p className="page-kicker" data-reveal>THE COMPLETE CATALOGUE · 1887—1927</p>
        <h1 data-reveal>Every case, <em>accounted for.</em></h1>
        <p data-reveal>Browse the novels, short stories, and related writing. Each entry includes a concise summary and a link to its case file.</p>
      </section>
      <section className="editorial-wrap works-content" aria-label="Sherlock Holmes works">
        <WorksCatalogue />
      </section>
    </main>
  )
}
