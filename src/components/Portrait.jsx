import { motion } from 'framer-motion'

// Full-width hero photo in a large rounded frame. Portrait crop on phones, wide
// crop from `sm` up; object-position keeps the face and guitar in view.
export default function Portrait() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[1.75rem] sm:mt-14"
    >
      <img
        src="/portrait.jpg"
        alt="Adil Arya singing and playing acoustic guitar at a microphone"
        width={1206}
        height={1303}
        decoding="async"
        className="block aspect-[4/5] h-auto w-full object-cover object-[50%_35%] sm:aspect-[16/10]"
      />
    </motion.div>
  )
}
