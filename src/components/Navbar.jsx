import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import ContactModal from './ContactModal'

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
    <div className="tabs col-span-2 row-start-2 md:col-span-1 md:row-start-auto">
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
  const [scrolled, setScrolled]       = useState(() => window.scrollY > 20)
  const [contactOpen, setContactOpen] = useState(false)
  const { pathname } = useLocation()

  // The bar blends into the page at the top and only frosts over once scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll() // resync for a deep link that loads already scrolled
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        data-fixed-bar
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
          scrolled
            ? 'border-line bg-paper supports-[backdrop-filter]:bg-paper/90 supports-[backdrop-filter]:backdrop-blur-xl supports-[backdrop-filter]:backdrop-saturate-[1.8]'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2.5 px-6 py-2.5 md:grid-cols-[1fr_auto_1fr]">
          <Link to="/" className="justify-self-start rounded-md">
            <span className="text-[17px] font-semibold tracking-tight text-ink">Adil Arya</span>
          </Link>

          <Tabs pathname={pathname} />

          <button
            onClick={() => setContactOpen(true)}
            className="btn-base btn-primary col-start-2 row-start-1 justify-self-end whitespace-nowrap px-4 py-1.5 text-sm md:col-start-3"
          >
            Get in touch
          </button>
        </div>
      </motion.nav>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}
