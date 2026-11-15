import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { stories } from '@/lib/stories'

const milestones = [
  { year: '1887', title: 'The first case', note: 'A Study in Scarlet introduces Sherlock Holmes and Dr. John Watson.' },
  { year: '1891', title: 'The Strand years', note: 'The short stories begin their celebrated run in The Strand Magazine.' },
  { year: '1893', title: 'The Final Problem', note: 'Doyle publishes Holmes’s apparent last case in the Reichenbach Falls.' },
  { year: '1901', title: 'Back on the moor', note: 'The Hound of the Baskervilles returns Holmes to readers.' },
  { year: '1903', title: 'The return', note: 'The Empty House begins the second series of short stories.' },
  { year: '1927', title: 'The final case-book', note: 'The Adventure of the Veiled Lodger closes the canonical short-story record.' },
]

const decades = Array.from(new Set(stories.map(story => `${Math.floor(Number(story.year.match(/\d{4}/)?.[0] ?? 1887) / 10) * 10}s`)))
  .sort((a, b) => Number.parseInt(a) - Number.parseInt(b))

export function TimelineContent() {
  return (
    <>
      <section className="timeline-milestones" aria-label="Milestones in the publication history">
        {milestones.map((item, index) => (
          <article className="milestone" data-reveal key={item.year}>
            <span className="milestone-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="milestone-year">{item.year}</span>
            <div><h2>{item.title}</h2><p>{item.note}</p></div>
          </article>
        ))}
      </section>

      <div className="timeline-archive">
        {decades.map(decade => {
          const start = Number.parseInt(decade)
          const entries = stories.filter(story => {
            const year = Number(story.year.match(/\d{4}/)?.[0] ?? 1887)
            return Math.floor(year / 10) * 10 === start
          })
          if (entries.length === 0) return null
          return (
            <section className="timeline-decade" key={decade} aria-labelledby={`decade-${decade}`}>
              <h2 id={`decade-${decade}`} className="decade-label" data-reveal>{decade}</h2>
              <div className="decade-entries">
                {entries.map(story => (
                  <article className="timeline-entry" key={story.slug} data-reveal>
                    <time>{story.year}</time>
                    <div><p className="page-kicker">{story.collection}</p><h3><Link href={`/story/${story.slug}`}>{story.title}<ArrowUpRight size={15} aria-hidden="true" /></Link></h3><p>{story.description}</p></div>
                  </article>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
