import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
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
  const [contactOpen, setContactOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <>
      {/* Same tint as the page and no border, so it is invisible at the top and
          only shows as frosted glass once content scrolls under it. */}
      <nav data-fixed-bar className="nav-bar fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto grid max-w-5xl grid-cols-[1fr_auto] items-center gap-3 px-6 py-2.5 md:py-3 md:grid-cols-[1fr_auto_1fr]">
          <Link to="/" className="justify-self-start rounded-md">
            <span className="text-[19px] font-semibold tracking-[-0.02em] text-ink">Adil Arya</span>
          </Link>

          <Tabs pathname={pathname} />

          <button
            onClick={() => setContactOpen(true)}
            className="nav-pill col-start-2 row-start-1 justify-self-end md:col-start-3"
          >
            Get in touch
          </button>
        </div>
      </nav>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}
