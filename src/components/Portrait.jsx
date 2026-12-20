import { motion } from 'framer-motion'

// Static hero portrait with no frame — the edges dissolve into the page.
// Two alpha masks (one per axis, nested so they intersect without relying on
// mask-composite) feather all four sides to transparent. Multi-stop ramps
// rather than a straight fade, so the falloff eases out instead of banding.
const FADE_X =
  'linear-gradient(to right,' +
  'rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 4%, rgba(0,0,0,0.8) 9%, #000 14%,' +
  '#000 86%, rgba(0,0,0,0.8) 91%, rgba(0,0,0,0.35) 96%, rgba(0,0,0,0) 100%)'

const FADE_Y =
  'linear-gradient(to bottom,' +
  'rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 4%, rgba(0,0,0,0.8) 9%, #000 14%,' +
  '#000 86%, rgba(0,0,0,0.8) 91%, rgba(0,0,0,0.35) 96%, rgba(0,0,0,0) 100%)'

export default function Portrait() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="mx-auto w-fit"
      style={{ WebkitMaskImage: FADE_X, maskImage: FADE_X }}
    >
      <img
        src="/portrait.jpg"
        alt="Adil Arya singing and playing acoustic guitar at a microphone"
        width={1206}
        height={1303}
        decoding="async"
        className="block h-auto w-[300px] sm:w-[380px] lg:w-[400px]"
        style={{ WebkitMaskImage: FADE_Y, maskImage: FADE_Y }}
      />
    </motion.div>
  )
}
