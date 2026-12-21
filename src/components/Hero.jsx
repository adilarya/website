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
    <section className="relative min-h-screen flex items-center pt-24 pb-16">
      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-24 items-center">

          <div>
            <motion.h1 {...rise(0.12)} className="display text-[3.25rem] sm:text-7xl lg:text-[5.25rem]">
              Adil Arya
            </motion.h1>

            <motion.p {...rise(0.2)} className="mt-5 text-lg sm:text-xl text-ink-soft max-w-measure leading-relaxed">
              I work where <span className="text-ink italic font-serif">creativity</span> meets{' '}
              <span className="text-ink italic font-serif">mathematics</span>: building multi-agent
              systems and training models from scratch.
            </motion.p>

            <motion.div {...rise(0.28)} className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/projects" className="btn-base btn-primary rounded-full px-7 py-3 text-sm">
                See my work
              </Link>
            </motion.div>

            <motion.div {...rise(0.36)} className="mt-7 flex items-center gap-4 text-ink-soft">
              <a
                href="https://github.com/adilarya"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-ink transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/adilarya/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-ink transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </motion.div>
          </div>

          <div className="order-first lg:order-last">
            <Portrait />
          </div>
        </div>
      </div>
    </section>
  )
}
