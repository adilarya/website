import { motion } from 'framer-motion'

// Static hero portrait with no frame — the edges dissolve into the page.
// Two alpha masks (one per axis, nested so they intersect without relying on
// mask-composite) feather all four sides to transparent, letting the white page
// show through. Multi-stop ramps rather than a straight fade, so the falloff
// eases out instead of banding.
//
// Real photo pixels only — no synthetic padding. The crop leaves ~8% of stone
// above the head so the top can blend as far as the sides do (~47px each at
// desktop size). Below the feet the original only gives 2.8%, so FADE_Y is
// deliberately asymmetric: a long ramp in, a short one out. Sides reach 14%,
// clearing the sleeves at ~18%.
const FADE_X =
  'linear-gradient(to right,' +
  'rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 4%, rgba(0,0,0,0.8) 9%, #000 14%,' +
  '#000 86%, rgba(0,0,0,0.8) 91%, rgba(0,0,0,0.35) 96%, rgba(0,0,0,0) 100%)'

const FADE_Y =
  'linear-gradient(to bottom,' +
  'rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 2.2%, rgba(0,0,0,0.8) 4.8%, #000 7.5%,' +
  '#000 97.4%, rgba(0,0,0,0.88) 98.2%, rgba(0,0,0,0.5) 99%, rgba(0,0,0,0) 100%)'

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
        alt="Adil Arya in cap and gown at his University of Minnesota graduation"
        width={760}
        height={1478}
        decoding="async"
        className="block h-auto w-[250px] sm:w-[290px] lg:w-[320px]"
        style={{ WebkitMaskImage: FADE_Y, maskImage: FADE_Y }}
      />
    </motion.div>
  )
}
