import { useRef, useState, useEffect, lazy, Suspense } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ChevronRight, X } from 'lucide-react'
import { EXPERIENCE } from '../data/experience'
import { lockScroll, unlockScroll } from '../lib/scrollLock'

// Three.js only loads when an Experience logo that needs it actually renders.
const Logo3D = lazy(() => import('./Logo3D'))

const SPRING = { type: 'spring', stiffness: 260, damping: 30 }

// Logo tile — shared between the list row and the popup so it can glide
// between them. Renders a 3D mark when `exp.logo3d` is set, else the 2D image.
function LogoTile({ exp, size = 'md' }) {
  const dim = size === 'lg' ? 'w-20 h-20' : 'w-14 h-14'
  // 3D mark floats with no frame; 2D logos keep the bordered tile.
  const box = exp.logo3d ? '' : 'rounded-[22%] overflow-hidden bg-white'
  return (
    <motion.div
      layoutId={`logo-${exp.slug}`}
      transition={SPRING}
      className={`flex-shrink-0 ${dim} ${box}`}
    >
      {exp.logo3d ? (
        // Empty fallback (not the 2D jpg) so the original logo never flashes
        // while Three.js loads; the 3D mark fades itself in when ready.
        <Suspense fallback={null}>
          <Logo3D kind={exp.logo3d} className="w-full h-full" />
        </Suspense>
      ) : (
        <>
          <img
            src={exp.logo}
            alt={exp.company}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
              e.currentTarget.nextSibling.style.display = 'flex'
            }}
          />
          <span className="hidden w-full h-full items-center justify-center text-xs font-medium text-ink-muted">
            {exp.initials}
          </span>
        </>
      )}
    </motion.div>
  )
}

export default function Experience() {
  const ref      = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [selected, setSelected] = useState(null)

  // Esc to close + lock background scroll while a popup is open.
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
    <section id="experience" ref={ref} className="relative pt-28 pb-24 md:pt-32">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <h2 className="display text-[2.5rem] sm:text-[3.5rem]">Where I&apos;ve worked.</h2>
        </motion.div>

        <div className="surface [--inset:6.25rem]">
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={exp.slug}
              className="row-item"
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              <button
                onClick={() => setSelected(exp)}
                className="row w-full text-left flex items-center gap-4 px-6 py-5"
              >
                <div className="flex flex-1 items-center gap-5 min-w-0">
                  <LogoTile exp={exp} />
                  <div className="min-w-0">
                    <div>
                      <motion.span
                        layoutId={`company-${exp.slug}`}
                        transition={SPRING}
                        className="text-xl sm:text-2xl font-semibold tracking-tight text-ink"
                      >
                        {exp.company}
                      </motion.span>
                    </div>
                    <motion.div
                      layoutId={`role-${exp.slug}`}
                      transition={SPRING}
                      className="mt-0.5 text-[15px] sm:text-[17px] leading-snug text-ink-muted"
                    >
                      {exp.role}
                    </motion.div>
                    <div className="mt-1 text-[13px] text-ink-muted sm:hidden">{exp.period}</div>
                  </div>
                </div>
                <span className="hidden sm:block flex-shrink-0 text-[15px] text-ink-muted whitespace-nowrap">{exp.period}</span>
                <ChevronRight size={20} className="flex-shrink-0 text-[#c7c7cc]" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Popup — shares logo / company / role with the row above via layoutId */}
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
            aria-label={`${selected.company} — ${selected.role}`}
          >
            <div className="fixed inset-0 bg-black/30 supports-[backdrop-filter]:backdrop-blur-md" />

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
                <LogoTile exp={selected} size="lg" />
                <div className="min-w-0 pt-1">
                  <motion.span
                    layoutId={`company-${selected.slug}`}
                    transition={SPRING}
                    className="block text-2xl font-semibold tracking-tight text-ink leading-tight"
                  >
                    {selected.company}
                  </motion.span>
                  <motion.div
                    layoutId={`role-${selected.slug}`}
                    transition={SPRING}
                    className="mt-0.5 text-[17px] leading-snug text-ink-muted"
                  >
                    {selected.role}
                  </motion.div>
                </div>
              </div>

              {/* the rest fades in once the shared elements have moved */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: 0.12 }}
              >
                {selected.summary && (
                  <p className="mt-6 text-[17px] leading-relaxed text-ink">{selected.summary}</p>
                )}

                <ul className="mt-4 space-y-2.5">
                  {selected.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                      <span className="mt-2 flex-shrink-0 w-1 h-1 rounded-full bg-ink/40" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
