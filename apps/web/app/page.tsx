import Link from 'next/link';
import { Shell } from '../components/Shell';
import styles from './home.module.css';

const DEMO_DECK_ID = '00000000-0000-4000-a000-000000000001';
const GITHUB_URL = 'https://github.com/adhikareeprayush/slide-forge';

const PIPELINE = [
  { n: '01', title: 'Brief', body: 'Drop a topic, audience, and tone. One sentence is enough to start.' },
  { n: '02', title: 'Outline', body: 'The model drafts a deck structure and picks a layout per slide.' },
  { n: '03', title: 'Slots stream', body: 'Copy and images fill slot by slot — you watch the deck assemble live.' },
  { n: '04', title: 'Refine', body: 'Edit any slot, swap a layout, undo. The slide stays the unit of work.' },
  { n: '05', title: 'Export', body: 'Ship to PDF, PPTX, or HTML. The deck is yours, no lock-in.' },
];

const LAYOUTS = [
  { id: 'title-hero', name: 'Title Hero', tag: 'opener', kind: 'title' },
  { id: 'media-right', name: 'Media Right', tag: 'split', kind: 'media' },
  { id: 'bullet-list', name: 'Bullet List', tag: 'points', kind: 'bullets' },
  { id: 'two-column', name: 'Two Column', tag: 'compare', kind: 'columns' },
  { id: 'quote-full', name: 'Quote Full', tag: 'pause', kind: 'quote' },
  { id: 'data-chart', name: 'Data Chart', tag: 'evidence', kind: 'chart' },
  { id: 'closing-cta', name: 'Closing CTA', tag: 'closer', kind: 'cta' },
];

const SLOT_LINES = [0, 1, 2, 3, 4];

const SDK_SNIPPET = `import { defineSlide } from '@slideforge/sdk';

export default defineSlide({
  id: 'media-right',
  name: 'Media Right',
  slots: {
    heading: { type: 'text', max: 60 },
    body:    { type: 'richtext' },
    media:   { type: 'image', aspect: '4:3' },
  },
  render: ({ heading, body, media }) => (
    <section className="grid two">
      <div><h2>{heading}</h2>{body}</div>
      <figure>{media}</figure>
    </section>
  ),
});`;

export default function Home() {
  return (
    <Shell badge="open source">
      <main className={styles.main}>
        {/* Workbench hero — the product, mid-generation */}
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>
              <span className={styles.kickerDot} aria-hidden />
              Open-source · NVIDIA NIM · typed layouts
            </p>
            <h1 className={styles.title}>
              Watch a brief become a deck, slot by slot.
            </h1>
            <p className={styles.lead}>
              SlideForge drafts the outline, picks a layout for every slide, and streams the copy
              and images in while you watch. Then you refine each slot in an editor that treats
              slides like craft — not template cells.
            </p>

            <div className={styles.briefBar}>
              <span className={styles.briefPrompt} aria-hidden>
                brief&nbsp;›
              </span>
              <span className={styles.briefText}>
                A 7-slide pitch for a developer-tools startup, technical and direct.
              </span>
              <Link href="/generate" className={styles.briefGo} aria-label="Start generating">
                Generate
              </Link>
            </div>

            <div className={styles.ctas}>
              <Link href="/generate" className={styles.primary}>
                Create a presentation
              </Link>
              <Link href={`/preview/${DEMO_DECK_ID}`} className={styles.secondary}>
                View demo deck →
              </Link>
            </div>
          </div>

          <div className={styles.heroPanel} aria-hidden>
            <div className={styles.panelBar}>
              <span className={styles.liveDot} />
              <span className={styles.panelStatus}>Generating</span>
              <span className={styles.panelCount}>4 / 7 slides</span>
            </div>
            <div className={styles.canvas}>
              <div className={styles.canvasTag}>media-right</div>
              <div className={styles.slotHeading} />
              <div className={styles.slotBody}>
                {SLOT_LINES.map((i) => (
                  <span key={i} className={styles.slotLine} style={{ animationDelay: `${i * 0.18}s` }} />
                ))}
              </div>
              <div className={styles.slotMedia}>
                <span className={styles.slotMediaGlow} />
              </div>
            </div>
            <div className={styles.filmstrip}>
              {LAYOUTS.map((l, i) => (
                <span
                  key={l.id}
                  className={`${styles.thumb} ${i < 3 ? styles.thumbDone : ''} ${i === 3 ? styles.thumbActive : ''}`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Pipeline — a real sequence, so the numbering earns its place */}
        <section className={styles.pipeline}>
          <header className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>From one line to a finished deck</h2>
            <p className={styles.sectionLead}>
              Generation is a pipeline you can see. Every stage hands off to the next, and you can
              step in at any point.
            </p>
          </header>
          <ol className={styles.steps}>
            {PIPELINE.map((step) => (
              <li key={step.n} className={styles.step}>
                <span className={styles.stepNum}>{step.n}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Layouts specimen strip — the seven real layouts */}
        <section className={styles.layoutsSection}>
          <header className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>Seven layouts, each a real component</h2>
            <p className={styles.sectionLead}>
              The model chooses from a typed catalog. Each layout owns its slots and rendering —
              and you can add your own.
            </p>
          </header>
          <div className={styles.layoutGrid}>
            {LAYOUTS.map((l) => (
              <Link key={l.id} href={`/layouts/${l.id}`} className={styles.layoutCard}>
                <div className={styles.layoutArt} data-kind={l.kind} aria-hidden>
                  <span />
                  <span />
                  <span />
                </div>
                <div className={styles.layoutMeta}>
                  <span className={styles.layoutName}>{l.name}</span>
                  <span className={styles.layoutTag}>{l.tag}</span>
                </div>
              </Link>
            ))}
            <Link href="/layouts" className={`${styles.layoutCard} ${styles.layoutMore}`}>
              <span className={styles.layoutMoreLabel}>Browse all layouts</span>
              <span className={styles.layoutMoreArrow} aria-hidden>
                →
              </span>
            </Link>
          </div>
        </section>

        {/* Built for developers — code-forward, since it's an open SDK */}
        <section className={styles.dev}>
          <div className={styles.devCode}>
            <div className={styles.codeBar}>
              <span className={styles.codeFile}>layouts/media-right/slide.config.ts</span>
            </div>
            <pre className={styles.code}>
              <code>{SDK_SNIPPET}</code>
            </pre>
          </div>
          <div className={styles.devCopy}>
            <h2 className={styles.sectionTitle}>Layouts are code you own</h2>
            <p className={styles.sectionLead}>
              A layout is a typed config plus a render function. Define the slots, describe the
              constraints, and the generator knows how to fill it.
            </p>
            <ul className={styles.devList}>
              <li>
                <strong>Typed SDK.</strong> `defineSlide` gives you slot validation and autocompletion
                end to end.
              </li>
              <li>
                <strong>NVIDIA NIM.</strong> Generation runs on NIM-hosted models — swap providers
                without touching your layouts.
              </li>
              <li>
                <strong>Community by PR.</strong> New layouts land through pull requests, not a
                plugin store.
              </li>
            </ul>
            <div className={styles.ctas}>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={styles.secondary}>
                Read the source →
              </a>
            </div>
          </div>
        </section>

        {/* Closing band */}
        <section className={styles.closing}>
          <h2 className={styles.closingTitle}>Start with a sentence.</h2>
          <p className={styles.closingLead}>
            Type a brief and watch the first slide appear. Refine the rest, or let the model finish
            the deck.
          </p>
          <div className={styles.ctas}>
            <Link href="/generate" className={styles.primary}>
              Create a presentation
            </Link>
            <Link href="/layouts" className={styles.secondary}>
              Explore the layouts →
            </Link>
          </div>
        </section>
      </main>
    </Shell>
  );
}
