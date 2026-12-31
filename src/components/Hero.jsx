import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Github, Linkedin } from 'lucide-react'

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-photo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      >
        {/* settles back slightly as it fades up, like a slow camera pull */}
        <motion.img
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
          src="/hero-1400.webp"
          srcSet="/hero-1400.webp 1400w, /hero-2412.webp 2412w"
          sizes="(max-width: 767px) 130vw, 60vw"
          alt="Adil Arya singing and playing acoustic guitar at a microphone"
          width={2412}
          height={2606}
          decoding="async"
          fetchpriority="high"
        />
      </motion.div>

      <div className="hero-copy">
        <motion.h1 {...rise(0.15)} className="hero-name">
          Adil Arya
        </motion.h1>

        <motion.p {...rise(0.22)} className="mt-7 max-w-[31rem] text-balance text-[19px] leading-snug text-[#e3e5e9]">
          I work where creativity meets mathematics: building{' '}
          <span className="whitespace-nowrap">multi-agent</span> systems and training models from scratch.
        </motion.p>

        <motion.div {...rise(0.29)} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link to="/projects" className="btn-base btn-primary px-4 py-2.5 text-[15px]">
            See my work
          </Link>
          <div className="flex items-center gap-4 text-ink-soft">
            <a
              href="https://github.com/adilarya"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-1 transition-colors hover:text-white"
            >
              <Github size={22} strokeWidth={1.75} />
            </a>
            <a
              href="https://www.linkedin.com/in/adilarya/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-1 transition-colors hover:text-white"
            >
              <Linkedin size={22} strokeWidth={1.75} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
