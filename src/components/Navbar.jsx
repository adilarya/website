import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ContactModal from './ContactModal'
import { lockScroll, unlockScroll } from '../lib/scrollLock'

const navLinks = [
  { label: 'Engineering', to: '/projects' },
  { label: 'Experience',  to: '/experience' },
  { label: 'Education',   to: '/education' },
]

// Warm the Three.js chunk when the user hovers/focuses the Experience link, so
// the 3D logos are usually ready by the time the page mounts.
const prefetchLogo3D = () => { import('./Logo3D') }

// Segmented control: grey track, white thumb that slides to the active tab.
// On pages with no tab (home) the thumb fades out in place, and on the way back
// it fades in at the new tab instead of sliding across from the old one.
function Tabs({ pathname }) {
  const active = navLinks.findIndex(l => l.to === pathname)
  const prev = useRef(active)
  const lastShown = useRef(Math.max(active, 0))
  const slides = prev.current !== -1
  const index = active === -1 ? lastShown.current : active

  useEffect(() => {
    prev.current = active
    if (active !== -1) lastShown.current = active
  }, [active])

  return (
    <div className="tabs">
      <span
        aria-hidden="true"
        className="tabs-thumb"
        style={{
          transform: `translateX(${index * 100}%)`,
          opacity: active === -1 ? 0 : 1,
          transitionProperty: slides ? 'transform, opacity' : 'opacity',
        }}
      />
      {navLinks.map(link => {
        const has3D = link.to !== '/projects'
        return (
          <Link
            key={link.to}
            to={link.to}
            aria-current={pathname === link.to ? 'page' : undefined}
            onMouseEnter={has3D ? prefetchLogo3D : undefined}
            onFocus={has3D ? prefetchLogo3D : undefined}
          >
            {link.label}
          </Link>
        )
      })}
    </div>
  )
}

export default function Navbar() {
  const [contactOpen, setContactOpen] = useState(false)
  const [menuOpen, setMenuOpen]       = useState(false)
  const { pathname } = useLocation()

  // Phone menu: close on navigation, Esc, or growing past the `md` breakpoint,
  // and hold the page still while it is open.
  useEffect(() => { setMenuOpen(false) }, [pathname])
  useEffect(() => {
    if (!menuOpen) return
    const close = () => setMenuOpen(false)
    const onKey = (e) => { if (e.key === 'Escape') close() }
    const desktop = window.matchMedia('(min-width: 768px)')
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', close)
    lockScroll()
    return () => {
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', close)
      unlockScroll()
    }
  }, [menuOpen])

  return (
    <>
      {/* Same tint as the page and no border, so it is invisible at the top and
          only shows as frosted glass once content scrolls under it. */}
      <nav data-fixed-bar className="nav-bar fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-6 py-2.5 md:grid md:grid-cols-[1fr_auto_1fr] md:py-3">
          <Link to="/" onClick={() => setMenuOpen(false)} className="justify-self-start rounded-md">
            <span className="text-[19px] font-semibold tracking-[-0.02em] text-ink">Adil Arya</span>
          </Link>

          <div className="hidden md:block">
            <Tabs pathname={pathname} />
          </div>

          <button
            onClick={() => setContactOpen(true)}
            className="nav-pill hidden justify-self-end md:inline-flex"
          >
            Get in touch
          </button>

          <button
            onClick={() => setMenuOpen(open => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="-mr-2.5 grid h-11 w-11 place-items-center rounded-full text-ink transition-colors active:bg-ink/5 md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-paper px-6 pb-8 pt-24 md:hidden"
          >
            <motion.div
              initial={{ y: -12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
              className="flex flex-col"
            >
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === link.to ? 'page' : undefined}
                  className={`rounded-md py-2.5 text-[32px] font-semibold leading-tight tracking-[-0.03em] ${
                    pathname !== '/' && pathname !== link.to ? 'text-ink-muted' : 'text-ink'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => { setMenuOpen(false); setContactOpen(true) }}
                className="nav-pill nav-pill-lg mt-8"
              >
                Get in touch
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}
