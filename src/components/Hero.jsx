import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Github, Linkedin } from 'lucide-react'
import Portrait from './Portrait'

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function Hero() {
  return (
    <section className="px-6 pt-36 pb-16 md:pt-32 sm:pb-24">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h1 {...rise(0.05)} className="display text-[3.5rem] sm:text-7xl lg:text-[6rem]">
          Adil Arya
        </motion.h1>

        <motion.p {...rise(0.12)} className="mx-auto mt-4 max-w-2xl text-balance text-xl sm:text-2xl leading-snug tracking-tight text-ink-muted">
          I work where <span className="font-semibold text-ink">creativity</span> meets{' '}
          <span className="font-semibold text-ink">mathematics</span>: building <span className="whitespace-nowrap">multi-agent</span>{' '}
          systems and training models from scratch.
        </motion.p>

        <motion.div {...rise(0.19)} className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Link to="/projects" className="btn-base btn-primary px-6 py-3 text-[17px]">
            See my work
          </Link>
          <div className="flex items-center gap-5 text-ink-muted">
            <a
              href="https://github.com/adilarya"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-md p-1 hover:text-ink transition-colors"
            >
              <Github size={22} strokeWidth={1.75} />
            </a>
            <a
              href="https://www.linkedin.com/in/adilarya/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-md p-1 hover:text-ink transition-colors"
            >
              <Linkedin size={22} strokeWidth={1.75} />
            </a>
          </div>
        </motion.div>
      </div>

      <Portrait />
    </section>
  )
}
