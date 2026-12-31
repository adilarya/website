import { ArrowUpRight } from 'lucide-react'

export default function HackerHallEntry({ onEnter }) {
  return (
    <button
      type="button"
      onClick={onEnter}
      aria-label="Enter the Terminal"
      className="group flex w-full items-center justify-between gap-6 rounded-lg bg-paper-raised px-6 py-8 text-left
                 transition-colors duration-300 hover:bg-[#222224] sm:px-10 sm:py-10"
    >
      <span>
        <span className="block text-[13px] sm:text-[15px] text-ink-muted">Browse hackathon projects on the</span>
        <span className="mt-1 block text-3xl font-medium tracking-[-0.03em] text-white sm:text-[2.5rem] sm:leading-tight">
          Terminal
        </span>
      </span>
      <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded bg-white/10 text-white transition-colors group-hover:bg-white group-hover:text-black">
        <ArrowUpRight size={20} />
      </span>
    </button>
  )
}
