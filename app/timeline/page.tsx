import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = createPageMetadata(
  'Publication Timeline',
  'Follow the Sherlock Holmes canon from A Study in Scarlet in 1887 through the final case-book in 1927, with later Holmes-related writing identified separately through 1948.',
  '/timeline',
)
import { TimelineContent } from '@/components/timeline-content'

export default function TimelinePage() {
  return (
    <main className="editorial-page timeline-page">
      <SiteHeader />
      <section className="page-hero compact-hero timeline-hero">
        <p className="page-kicker" data-reveal>PUBLICATION CHRONOLOGY · 1887—1948</p>
        <h1 data-reveal>A literary history.<br /><em>Across decades.</em></h1>
        <p data-reveal>The Sherlock Holmes canon appeared from 1887 through 1927; later Holmes-related writing is listed separately by publication decade.</p>
      </section>
      <section className="editorial-wrap timeline-content">
        <div className="page-section-heading" data-reveal>
          <div><p className="page-kicker">THE PRINCIPAL MILESTONES</p><h2>Holmes in <em>print.</em></h2></div>
          <p>Dates below follow first publication, not the fictional chronology of the cases.</p>
        </div>
        <TimelineContent />
      </section>
    </main>
  )
}
