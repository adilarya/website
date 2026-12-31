import { useRef, useState, useEffect, lazy, Suspense } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ArrowUpRight, ChevronRight, X } from 'lucide-react'
import { EDUCATION } from '../data/education'
import { lockScroll, unlockScroll } from '../lib/scrollLock'

const Logo3D = lazy(() => import('./Logo3D'))

const SPRING = { type: 'spring', stiffness: 260, damping: 30 }

// Logo tile, shared between row and popup so it glides between them. Renders a
// 3D mark when `edu.logo3d` is set (no frame), else the 2D image in a tile.
function LogoTile({ edu, size = 'md' }) {
  const dim = size === 'lg' ? 'w-20 h-20' : 'w-14 h-14 sm:w-[4.5rem] sm:h-[4.5rem]'
  const box = edu.logo3d ? 'logo-3d' : 'rounded overflow-hidden bg-white'
  return (
    <motion.div
      layoutId={`edu-logo-${edu.slug}`}
      transition={SPRING}
      className={`flex-shrink-0 ${dim} ${box}`}
    >
      {edu.logo3d ? (
        <Suspense fallback={null}>
          <Logo3D kind={edu.logo3d} className="w-full h-full" />
        </Suspense>
      ) : (
        <>
          <img
            src={edu.logo}
            alt={edu.school}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
              e.currentTarget.nextSibling.style.display = 'flex'
            }}
          />
          <span className="hidden w-full h-full items-center justify-center text-xs font-medium text-ink-muted">
            {edu.initials}
          </span>
        </>
      )}
    </motion.div>
  )
}

// A single label / value line in the popup's record.
function Fact({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-2.5 border-b border-line last:border-0">
      <span className="text-[15px] text-ink-muted">{label}</span>
      <span className="text-[15px] text-ink text-right">{value}</span>
    </div>
  )
}

export default function Education() {
  const ref      = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [selected, setSelected] = useState(null)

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
    <section id="education" ref={ref} className="relative pt-28 pb-24 md:pt-32">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <h2 className="display text-[clamp(2.75rem,7vw,5.25rem)]">Where I&apos;ve studied.</h2>
        </motion.div>

        <div className="surface">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.slug}
              className="row-item"
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              <button
                onClick={() => setSelected(edu)}
                className="row w-full text-left flex items-center gap-6 py-6 sm:py-9"
              >
                <div className="flex flex-1 items-center gap-5 min-w-0 sm:gap-7">
                  <LogoTile edu={edu} />
                  <div className="min-w-0">
                    <div>
                      <motion.span
                        layoutId={`edu-school-${edu.slug}`}
                        transition={SPRING}
                        className="text-[22px] sm:text-[28px] leading-tight font-medium tracking-[-0.03em] text-ink"
                      >
                        {edu.school}
                      </motion.span>
                    </div>
                    <motion.div
                      layoutId={`edu-degree-${edu.slug}`}
                      transition={SPRING}
                      className="mt-0.5 text-[15px] sm:text-[17px] leading-snug text-ink-muted"
                    >
                      {edu.degree}
                    </motion.div>
                    <div className="mt-1 text-[13px] text-ink-muted sm:hidden">{edu.period}</div>
                  </div>
                </div>
                <span className="hidden w-[15rem] flex-shrink-0 text-[15px] leading-snug text-ink-soft lg:block">
                  {edu.location}
                  {edu.gpa && <span className="block">GPA {edu.gpa}</span>}
                  {edu.honors.length > 0 && <span className="block text-ink-muted">{edu.honors.join(', ')}</span>}
                </span>
                <span className="hidden w-[9.5rem] flex-shrink-0 text-right sm:block text-[15px] text-ink-muted whitespace-nowrap">{edu.period}</span>
                <ChevronRight size={20} className="row-chevron" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Popup — transcript-style record (deliberately different from the job popup) */}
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
            aria-label={`${selected.school} — ${selected.degree}`}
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

              {/* shared header */}
              <div className="flex items-start gap-4 pr-8">
                <LogoTile edu={selected} size="lg" />
                <div className="min-w-0 pt-1">
                  <motion.span
                    layoutId={`edu-school-${selected.slug}`}
                    transition={SPRING}
                    className="block text-2xl font-medium tracking-[-0.025em] text-ink leading-tight"
                  >
                    {selected.school}
                  </motion.span>
                  <motion.div
                    layoutId={`edu-degree-${selected.slug}`}
                    transition={SPRING}
                    className="mt-0.5 text-[17px] leading-snug text-ink-muted"
                  >
                    {selected.degree}
                  </motion.div>
                </div>
              </div>

              {/* record body fades in after the morph */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: 0.12 }}
                className="mt-7"
              >
                <div>
                  <Fact label="Location" value={selected.location} />
                  {selected.gpa && <Fact label="GPA" value={selected.gpa} />}
                  {selected.concentration && <Fact label="Concentration" value={selected.concentration} />}
                </div>

                {selected.honors.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[15px] font-semibold text-ink mb-2.5">Awards</p>
                    <div className="flex flex-wrap gap-2">
                      {selected.honors.map(h => (
                        <span key={h} className="chip">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selected.clubs?.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[15px] font-semibold text-ink mb-2.5">Clubs</p>
                    <div className="space-y-3">
                      {selected.clubs.map(c => (
                        <div key={c.name} className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="text-[15px] text-ink">{c.name}</div>
                            <div className="text-[13px] text-ink-muted">{c.position}</div>
                          </div>
                          <span className="text-[13px] text-ink-muted flex-shrink-0 pt-0.5">{c.period}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selected.description && (
                  <p className="mt-6 text-[15px] leading-relaxed text-ink-soft">{selected.description}</p>
                )}

                {selected.transcript && (
                  <a
                    href={selected.transcript}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base btn-primary mt-6 px-5 py-2.5 text-[15px]"
                  >
                    View unofficial transcript
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
