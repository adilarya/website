import { ArrowUpRight } from 'lucide-react'

export default function HackerHallEntry({ onEnter }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="font-mono text-sm sm:text-base uppercase tracking-[0.14em] text-ink">
        Browse Hackathon projects on the
      </span>

      <button
        type="button"
        onClick={onEnter}
        aria-label="Enter the Terminal"
        className="group inline-flex items-center gap-2 rounded-[2px] bg-[#0a0a0c] px-4 py-2.5
                   shadow-[0_10px_24px_-14px_rgba(20,20,20,0.9)]
                   transition-[background-color,transform,box-shadow] duration-200
                   hover:bg-[#1c1c22] hover:-translate-y-0.5
                   hover:shadow-[0_16px_32px_-14px_rgba(20,20,20,0.95)]
                   focus-visible-ring"
      >
        <span className="font-mono text-sm sm:text-base uppercase tracking-[0.14em] text-white">
          Terminal
        </span>
        <ArrowUpRight
          size={17}
          className="text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </button>
    </div>
  )
}
