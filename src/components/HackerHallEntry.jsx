import { ArrowUpRight } from 'lucide-react'

export default function HackerHallEntry({ onEnter }) {
  return (
    <button
      type="button"
      onClick={onEnter}
      aria-label="Enter the Terminal"
      className="group flex w-full items-center justify-between gap-6 rounded-[1.75rem] bg-black px-6 py-8 text-left
                 transition-transform duration-300 hover:scale-[1.01] active:scale-[0.99] sm:px-10 sm:py-10"
    >
      <span>
        <span className="block text-[13px] sm:text-[15px] text-[#a1a1a6]">Browse hackathon projects on the</span>
        <span className="mt-1 block text-3xl font-semibold tracking-tight text-white sm:text-[2.5rem] sm:leading-tight">
          Terminal
        </span>
      </span>
      <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-full bg-white/15 text-white transition-colors group-hover:bg-white/25">
        <ArrowUpRight size={20} />
      </span>
    </button>
  )
}
