import { motion } from 'framer-motion'

// Hero photo with no frame: all four edges dissolve into the page. Two alpha
// masks (one per axis, nested so they intersect without mask-composite), with
// multi-stop ramps so the falloff eases out instead of banding.
const fade = (dir, size) =>
  `linear-gradient(to ${dir},` +
  `transparent 0%, rgba(0,0,0,0.12) ${size * 0.2}%, rgba(0,0,0,0.5) ${size * 0.5}%, rgba(0,0,0,0.88) ${size * 0.8}%, #000 ${size}%,` +
  `#000 ${100 - size}%, rgba(0,0,0,0.88) ${100 - size * 0.8}%, rgba(0,0,0,0.5) ${100 - size * 0.5}%, rgba(0,0,0,0.12) ${100 - size * 0.2}%, transparent 100%)`

const FADE_X = fade('right', 22)
const FADE_Y = fade('bottom', 20)

export default function Portrait() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="mx-auto mt-4 max-w-2xl"
      style={{ WebkitMaskImage: FADE_X, maskImage: FADE_X }}
    >
      <img
        src="/portrait.jpg"
        alt="Adil Arya singing and playing acoustic guitar at a microphone"
        width={1206}
        height={1303}
        decoding="async"
        className="block h-auto w-full"
        style={{ WebkitMaskImage: FADE_Y, maskImage: FADE_Y }}
      />
    </motion.div>
  )
}
