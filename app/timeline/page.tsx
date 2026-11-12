import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = createPageMetadata(
  'Publication Timeline',
  'Follow the publication history of Sherlock Holmes, from A Study in Scarlet in 1887 through the final case-book in 1927.',
  '/timeline',
)
import { TimelineContent } from '@/components/timeline-content'

export default function TimelinePage() {
  return (
    <main className="editorial-page timeline-page">
      <SiteHeader />
      <section className="page-hero compact-hero timeline-hero">
        <p className="page-kicker" data-reveal>PUBLICATION CHRONOLOGY · 1887—1927</p>
        <h1 data-reveal>Four decades.<br /><em>One remarkable mind.</em></h1>
        <p data-reveal>A reading timeline through the publication history of Sherlock Holmes—from the first novel to the final case-book.</p>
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
