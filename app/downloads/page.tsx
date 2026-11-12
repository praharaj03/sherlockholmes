import type { Metadata } from 'next'
import { Download, FileText } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata(
  'Reference Downloads',
  'Download the Sherlock Holmes reference PDF supplied for checking the archive’s story entries and summaries.',
  '/downloads',
)

export default function DownloadsPage() {
  return (
    <main className="editorial-page">
      <SiteHeader />
      <section className="page-hero compact-hero" aria-labelledby="downloads-title">
        <p className="page-kicker">THE READING ROOM · REFERENCE MATERIAL</p>
        <h1 id="downloads-title">The source volume.</h1>
        <p>The reference PDF provided for this archive, available to keep alongside the catalogue.</p>
        <span className="page-hero-seal" aria-hidden="true">PDF</span>
      </section>
      <section className="downloads-content editorial-wrap" aria-label="Available downloads">
        <article className="download-card" data-reveal>
          <span className="download-card-icon" aria-hidden="true"><FileText /></span>
          <div>
            <p className="page-kicker">REFERENCE EDITION</p>
            <h2>Sherlock Holmes source PDF</h2>
            <p>The PDF you supplied as source material for checking story entries and summaries.</p>
            <p className="download-card-meta">PDF · 4.6 MB</p>
          </div>
          <a className="download-action" href="/materials/sherlock-holmes-source.pdf" download="Sherlock-Holmes-Source.pdf">
            Download PDF <Download size={17} aria-hidden="true" />
          </a>
        </article>
      </section>
      <footer className="editorial-footer">
        <span>THE SHERLOCK HOLMES ARCHIVE · REFERENCE MATERIAL</span>
      </footer>
    </main>
  )
}
