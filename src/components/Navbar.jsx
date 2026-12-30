import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ContactModal from './ContactModal'

const navLinks = [
  { label: 'Engineering', to: '/projects' },
  { label: 'Experience',  to: '/experience' },
  { label: 'Education',   to: '/education' },
]

// Warm the Three.js chunk when the user hovers/focuses the Experience link, so
// the 3D logos are usually ready by the time the page mounts.
const prefetchLogo3D = () => { import('./Logo3D') }

export default function Navbar() {
  const [menuOpen, setMenuOpen]       = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the mobile menu whenever the route changes.
  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        data-fixed-bar
        className="fixed top-0 left-0 right-0 z-50 border-b border-black/5 bg-paper supports-[backdrop-filter]:bg-paper/80 supports-[backdrop-filter]:backdrop-blur-xl supports-[backdrop-filter]:backdrop-saturate-[1.8]"
      >
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/" className="flex-shrink-0 rounded-md">
            <span className="text-[17px] font-semibold tracking-tight text-ink">Adil Arya</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => {
              const isActive = pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={isActive ? 'page' : undefined}
                  onMouseEnter={link.to === '/experience' || link.to === '/education' ? prefetchLogo3D : undefined}
                  onFocus={link.to === '/experience' || link.to === '/education' ? prefetchLogo3D : undefined}
                  className={`rounded-md text-sm transition-colors duration-200 whitespace-nowrap ${
                    isActive ? 'font-medium text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setContactOpen(true)}
              className="btn-base btn-primary hidden md:inline-flex px-4 py-1.5 text-sm whitespace-nowrap"
            >
              Get in touch
            </button>
            <button
              onClick={() => setMenuOpen(prev => !prev)}
              className="md:hidden -mr-2 p-2 rounded-full text-ink hover:bg-ink/5 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-paper px-6 pt-20 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="py-2.5 text-[28px] font-semibold tracking-tight text-ink"
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => { setMenuOpen(false); setContactOpen(true) }}
                className="btn-base btn-primary mt-6 justify-center px-6 py-3 text-[17px]"
              >
                Get in touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}
