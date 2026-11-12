'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { useArchiveSound } from '@/components/archive-sound'
import { collections, stories } from '@/lib/stories'

const collectionOrder = ['Novel', 'The Adventures', 'The Memoirs', 'The Return', 'His Last Bow', 'The Case-Book', 'Stage play', 'Additional writing']
const collectionDescriptions: Record<string, string> = {
  Novel: 'Four long-form cases that open and close the canonical record.',
  'The Adventures': 'The first twelve short cases, gathered from The Strand Magazine.',
  'The Memoirs': 'Twelve recollections of Holmes’s earlier triumphs and final problem.',
  'The Return': 'The detective returns to active service in a new series of cases.',
  'His Last Bow': 'Eight later cases, including Holmes’s final published account.',
  'The Case-Book': 'The final twelve canonical short stories in publication order.',
  'Stage play': 'Doyle’s plays and theatrical adaptations.',
  'Additional writing': 'Related writing and auxiliary material, catalogued separately from the canon.',
}

export function WorksCatalogue() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All works')
  const { playTune } = useArchiveSound()

  const filteredStories = useMemo(() => stories.filter(story => {
    const matchesFilter = filter === 'All works' || story.type === filter
    const matchesQuery = `${story.title} ${story.collection} ${story.year} ${story.description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
    return matchesFilter && matchesQuery
  }), [filter, query])

  const groups = collectionOrder
    .map(collection => ({ collection, works: filteredStories.filter(story => story.collection === collection) }))
    .filter(group => group.works.length > 0)

  return (
    <div className="works-browser">
      <div className="works-controls">
        <label className="works-search">
          <Search size={19} aria-hidden="true" />
          <span className="sr-only">Search titles, collections, years, or summaries</span>
          <input
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search the archive…"
          />
        </label>
        <div className="works-filters" role="group" aria-label="Filter the archive by work type">
          {collections.map(collection => (
            <button
              type="button"
              key={collection}
              className={filter === collection ? 'works-filter is-selected' : 'works-filter'}
              aria-pressed={filter === collection}
              onClick={() => { setFilter(collection); playTune('action') }}
            >
              {collection}
            </button>
          ))}
        </div>
        <p className="works-result-count" aria-live="polite">{filteredStories.length} works in the archive</p>
      </div>

      {groups.length === 0 ? (
        <div className="works-empty" role="status">
          <h2>No matching entries</h2>
          <p>Try another title, collection, year, or search term.</p>
          <button type="button" onClick={() => { setQuery(''); setFilter('All works'); playTune('action') }}>Clear search</button>
        </div>
      ) : (
        <div className="works-groups">
          {groups.map(group => (
            <section className="work-section" key={group.collection} aria-labelledby={`section-${group.collection.replaceAll(' ', '-')}`}>
              <div className="work-section-heading" data-reveal>
                <div>
                  <p className="page-kicker">{group.works.length} {group.works.length === 1 ? 'ENTRY' : 'ENTRIES'}</p>
                  <h2 id={`section-${group.collection.replaceAll(' ', '-')}`}>{group.collection === 'Novel' ? 'The four novels' : group.collection === 'Stage play' ? 'The stage works' : group.collection === 'Additional writing' ? 'Beyond the canon' : group.collection}</h2>
                </div>
                <p>{collectionDescriptions[group.collection]}</p>
              </div>
              <div className="works-grid">
                {group.works.map((story, index) => (
                  <article className="work-card" key={story.slug} data-reveal>
                    <Link href={`/story/${story.slug}`} className="work-card-cover" style={{ '--cover': story.color } as React.CSSProperties} aria-label={`Open ${story.title}`} onClick={() => playTune('navigation')}>
                      <span className="work-card-number">{String(index + 1).padStart(2, '0')}</span>
                      <span className="work-card-ornament" aria-hidden="true">✳</span>
                      <span className="work-card-title">{story.title}</span>
                      <span className="work-card-author">{story.title === 'The Man Who Was Wanted' ? 'ARTHUR WHITAKER' : 'ARTHUR CONAN DOYLE'}</span>
                    </Link>
                    <div className="work-card-copy">
                      <div className="work-card-meta"><span>{story.year}</span><span>{story.type}</span></div>
                      <h3><Link href={`/story/${story.slug}`} onClick={() => playTune('navigation')}>{story.title}</Link></h3>
                      <p>{story.description}</p>
                      <div className="work-card-footer">
                        <span>{story.collection}</span>
                        <Link className="work-card-open" href={`/story/${story.slug}`} aria-label={`Read summary for ${story.title}`} onClick={() => playTune('navigation')}>
                          Read summary <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
