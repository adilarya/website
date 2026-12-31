import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Github, ArrowUpRight, ChevronRight, FileText, X } from 'lucide-react'
import { PAPERS, PROJECTS } from '../data/projects'
import HackerHallEntry from './HackerHallEntry'
import { useTakeover } from '../takeover'
import { lockScroll, unlockScroll } from '../lib/scrollLock'

const SPRING = { type: 'spring', stiffness: 260, damping: 30 }

function CategoryHeader({ label }) {
  return <h3 className="mb-4 text-[17px] font-medium tracking-[-0.015em] text-ink">{label}</h3>
}

// One list row (papers + projects share this). `kind` drives the layoutId + sub-line.
function Row({ kind, item, onOpen }) {
  const sub = kind === 'paper' ? item.venue : item.tags?.join(', ')
  return (
    <div className="row-item">
      <button onClick={onOpen} className="row w-full text-left flex items-center gap-6 py-6">
        <div className="min-w-0 flex-1">
          <motion.span
            layoutId={`${kind}-${item.slug}`}
            transition={SPRING}
            className="block text-xl sm:text-[26px] font-medium tracking-[-0.03em] text-ink leading-tight"
          >
            {item.title}
          </motion.span>
          {sub && <div className={`mt-1.5 text-[15px] text-ink-muted ${kind === 'project' ? 'lg:hidden' : ''}`}>{sub}</div>}
        </div>
        {sub && kind === 'project' && (
          <span className="hidden w-[17rem] flex-shrink-0 text-[15px] text-ink-muted lg:block">{sub}</span>
        )}
        <span className="flex-shrink-0 text-[15px] text-ink-muted">{item.year}</span>
        <ChevronRight size={20} className="row-chevron" aria-hidden="true" />
      </button>
    </div>
  )
}

function LinkRow({ links }) {
  if (!links) return null
  const A = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[15px] text-link">
      {children}
    </a>
  )
  return (
    <div className="mt-5 flex flex-wrap gap-5">
      {links.github && (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View on GitHub"
          className="inline-flex items-center gap-1.5 text-[15px] text-link"
        >
          <Github size={15} /> GitHub <ArrowUpRight size={13} />
        </a>
      )}
      {links.pdf    && <A href={links.pdf}><FileText size={14} /> PDF</A>}
      {links.arxiv  && <A href={links.arxiv}>arXiv <ArrowUpRight size={13} /></A>}
      {links.doi    && <A href={links.doi}>DOI <ArrowUpRight size={13} /></A>}
      {links.demo   && <A href={links.demo}>Live demo <ArrowUpRight size={13} /></A>}
    </div>
  )
}

function Tags({ tags }) {
  if (!tags?.length) return null
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {tags.map(t => <span key={t} className="chip">{t}</span>)}
    </div>
  )
}

export default function Projects() {
  const ref      = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [selected, setSelected] = useState(null) // { kind, item }
  const enter = useTakeover()

  useEffect(() => {
    if (!selected) return
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', onKey)
    lockScroll()
    return () => {
      window.removeEventListener('keydown', onKey)
      unlockScroll()
    }
  }, [selected])

  return (
    <section id="projects" ref={ref} className="relative pt-28 pb-24 md:pt-32">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="display text-[clamp(2.75rem,7vw,5.25rem)]">What I&apos;ve built.</h2>
        </motion.div>

        <div className="space-y-20">
          {/* Hacker Hall — glitch entry → blocky takeover */}
          <motion.div initial={{ opacity: 0, y: 14 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <HackerHallEntry onEnter={(e) => enter({ x: e.clientX, y: e.clientY }, '/terminal')} />
          </motion.div>

          {/* Research */}
          <motion.div initial={{ opacity: 0, y: 14 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <CategoryHeader label="Research" />
            <div className="surface">
              {PAPERS.length > 0 ? (
                PAPERS.map(p => (
                  <Row key={p.slug} kind="paper" item={p} onOpen={() => setSelected({ kind: 'paper', item: p })} />
                ))
              ) : (
                <p className="py-7 text-[17px] text-ink-muted">Coming soon.</p>
              )}
            </div>
          </motion.div>

          {/* 02 — Hacker Hall: special interactive section, built next. */}

          {/* 03 — Other Projects */}
          {PROJECTS.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 14 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
              <CategoryHeader label="Other Projects" />
              <div className="surface">
                {PROJECTS.map(p => (
                  <Row key={p.slug} kind="project" item={p} onOpen={() => setSelected({ kind: 'project', item: p })} />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        <p className="mt-10 text-center text-[15px] text-ink-muted">
          More on{' '}
          <a href="https://github.com/adilarya" target="_blank" rel="noopener noreferrer" className="text-link">
            github.com/adilarya
          </a>
        </p>
      </div>

      {/* Popup — shares the title with the row above via layoutId */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[60] flex overflow-y-auto p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.item.title}
          >
            <div className="scrim" />

            <motion.div
              onClick={(e) => e.stopPropagation()}
              className="sheet max-w-lg p-6 sm:p-8"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="sheet-close"
              >
                <X size={16} strokeWidth={2.5} />
              </button>

              <motion.span
                layoutId={`${selected.kind}-${selected.item.slug}`}
                transition={SPRING}
                className="block text-2xl font-medium tracking-[-0.025em] text-ink leading-tight pr-8"
              >
                {selected.item.title}
              </motion.span>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: 0.12 }}
              >
                {selected.kind === 'paper' ? (
                  <>
                    {selected.item.authors && <p className="mt-2 text-[15px] text-ink-soft">{selected.item.authors}</p>}
                    <p className="mt-1 text-[13px] text-ink-muted">
                      {selected.item.venue} · {selected.item.year}
                    </p>
                    {selected.item.abstract && (
                      <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{selected.item.abstract}</p>
                    )}
                    <Tags tags={selected.item.tags} />
                    <LinkRow links={selected.item.links} />
                  </>
                ) : (
                  <>
                    {selected.item.description && (
                      <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{selected.item.description}</p>
                    )}
                    <Tags tags={selected.item.tags} />
                    <LinkRow links={selected.item.links} />
                  </>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
