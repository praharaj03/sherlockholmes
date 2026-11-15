import type { Metadata } from 'next'
import { BookOpen, Cigarette, FlaskConical, Glasses, Music2, NotebookTabs } from 'lucide-react'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata(
  'About Sherlock Holmes',
  'A portrait of Sherlock Holmes through his methods, Baker Street life, familiar possessions, and details from Arthur Conan Doyle’s stories.',
  '/about',
)
import { SiteHeader } from '@/components/site-header'

const objects = [
  { title: 'The violin', detail: 'A Stradivarius is part of Holmes’s quiet hours at Baker Street, as well as his working life.', icon: Music2, note: 'MUSIC & MIND' },
  { title: 'The pipe', detail: 'Tobacco and a slow pipe accompany the long pauses in which Holmes studies a difficult case.', icon: Cigarette, note: 'A MOMENT TO THINK' },
  { title: 'The chemistry bench', detail: 'A working laboratory reflects Holmes’s habit of testing an idea against physical evidence.', icon: FlaskConical, note: 'EXPERIMENT & EVIDENCE' },
  { title: 'The magnifying glass', detail: 'A practical instrument for examining the smallest marks left at a scene.', icon: Glasses, note: 'OBSERVATION' },
  { title: 'The Persian slipper', detail: 'In The Musgrave Ritual, Watson recalls Holmes keeping tobacco in a Persian slipper.', icon: NotebookTabs, note: 'A CANONICAL DETAIL' },
  { title: 'The case notebook', detail: 'Holmes and Watson turn observations into a written record, preserving each case for later study.', icon: BookOpen, note: 'THE ARCHIVE' },
]

export default function AboutPage() {
  return (
    <main className="editorial-page about-page">
      <SiteHeader />
      <section className="page-hero about-hero">
        <p className="page-kicker" data-reveal>THE MAN & HIS METHOD · BAKER STREET</p>
        <h1 data-reveal>Sherlock Holmes,<br /><em>observed.</em></h1>
        <p data-reveal>A portrait of the consulting detective through the cases, habits, and familiar objects that shaped his world.</p>
        <span className="page-hero-seal" aria-hidden="true">221B</span>
      </section>

      <section className="about-intro editorial-wrap" data-reveal>
        <div className="section-ornament">A STUDY IN CHARACTER <span /></div>
        <div>
          <h2>A mind trained to <em>notice.</em></h2>
          <p>Sherlock Holmes is Arthur Conan Doyle’s consulting detective: a brilliant observer whose conclusions come from close attention to evidence. The stories are recorded largely by his friend and companion, Dr. John Watson, whose voice brings the cases from Baker Street to readers.</p>
          <p>Holmes is not simply a collection of clever deductions. He is a violinist, chemist, keen reader, and occasionally restless man—most at home when an unanswered question is before him.</p>
        </div>
      </section>

      <section className="belongings editorial-wrap" aria-labelledby="belongings-title">
        <div className="page-section-heading" data-reveal>
          <div><p className="page-kicker">OBJECTS OF A CONSULTING DETECTIVE</p><h2 id="belongings-title">The Baker Street <em>effects.</em></h2></div>
          <p>Details drawn from the stories—not a museum inventory, but a reading of the objects that recur in Holmes’s life.</p>
        </div>
        <div className="belongings-grid">
          {objects.map(({ title, detail, icon: Icon, note }, index) => (
            <article className="belonging-card" key={title} data-reveal>
              <div className="belonging-top"><span>{String(index + 1).padStart(2, '0')}</span><Icon size={22} aria-hidden="true" /></div>
              <p className="page-kicker">{note}</p><h3>{title}</h3><p>{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-colophon">
        <div className="editorial-wrap" data-reveal>
          <p className="page-kicker">A NOTE ON THE ARCHIVE</p>
          <h2>Read the cases.<br /><em>Meet the man.</em></h2>
          <p>This independent catalogue separates Doyle’s canonical works from related plays and auxiliary writing. The archive is a guide to the bibliography, not a substitute for the original texts.</p>
        </div>
      </section>
    </main>
  )
}
