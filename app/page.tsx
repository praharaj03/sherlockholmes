import Link from 'next/link'
import { ArrowDown, ArrowRight, BookOpen, Compass, Feather } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { stories } from '@/lib/stories'

export default function HomePage() {
  const featured = stories.slice(0, 4)

  return (
    <main className="editorial-page home-page">
      <SiteHeader />
      <section className="hero editorial-hero" id="top">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><span /> THE COMPLETE LITERARY ARCHIVE · EST. 1887</p>
          <h1>The game is<br /><em>never over.</em></h1>
          <p className="hero-copy">Every mystery. Every clue. Every story.<br />Step into the world of the world&apos;s greatest consulting detective.</p>
          <div className="hero-actions">
            <Link href="/works" className="button-gold">Explore the works <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/timeline" className="text-link">Follow the chronology <ArrowDown size={15} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="hero-caption"><span>51°31&apos; N &nbsp; 0°09&apos; W</span><span>LONDON, 1891 — A STUDY IN SHADOW</span></div>
        <div className="hero-seal" aria-hidden="true">221B<br /><small>BAKER ST.</small></div>
      </section>

      <section className="home-stats" aria-label="Archive contents" data-reveal>
        <div className="stat-intro">A lifetime of<br /><em>observation.</em></div>
        <div className="stat"><strong>4</strong><span>Original novels</span></div>
        <div className="stat"><strong>56</strong><span>Original short stories</span></div>
        <div className="stat"><strong>5</strong><span>Principal collections</span></div>
        <div className="stat"><strong>2</strong><span>Major stage plays</span></div>
        <p className="stat-note">Doyle’s canon, with related writing catalogued separately</p>
      </section>

      <section className="editorial-wrap home-featured">
        <div className="page-section-heading" data-reveal>
          <div><p className="page-kicker">THE ESSENTIALS</p><h2>Begin with a <em>classic.</em></h2></div>
          <Link href="/works" className="editorial-text-link">View all works <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="home-feature-grid">
          {featured.map((story, index) => (
            <Link href={`/story/${story.slug}`} className="home-feature-card" key={story.slug} data-reveal>
              <div className="home-feature-cover" style={{ '--cover': story.color } as React.CSSProperties}>
                <span>{story.type.toUpperCase()} · {story.year}</span>
                <i aria-hidden="true">{['⌕', '✦', '♧', '☾'][index]}</i>
                <strong>{story.title}</strong>
                <small>ARTHUR CONAN DOYLE</small>
              </div>
              <h3>{story.title}</h3>
              <p>{story.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-about-band" data-reveal>
        <div className="editorial-wrap home-about-inner">
          <div className="home-about-mark" aria-hidden="true">221B</div>
          <div><p className="page-kicker">A ROOM OF ONE’S OWN</p><h2>Beyond the cases,<br /><em>there is Baker Street.</em></h2><p>Meet Holmes through his habits, his method, and the familiar objects of his rooms at 221B.</p></div>
          <Link href="/about" className="button-gold">About Sherlock Holmes <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <footer className="editorial-footer"><Link className="brand" href="/"><span className="brand-mark">SH</span><span>THE SHERLOCK<br />HOLMES ARCHIVE</span></Link><span>An independent literary catalogue</span><Link href="/timeline"><Compass size={16} aria-hidden="true" /> Publication timeline</Link><Link href="/about"><Feather size={16} aria-hidden="true" /> About the archive</Link><BookOpen size={19} aria-hidden="true" /></footer>
    </main>
  )
}
