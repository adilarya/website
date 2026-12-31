import { ArrowUpRight } from 'lucide-react'

export default function HackerHallEntry({ onEnter }) {
  return (
    <button
      type="button"
      onClick={onEnter}
      aria-label="Enter the Terminal"
      className="term group flex w-full items-center justify-between gap-6 px-6 py-8 text-left sm:px-9 sm:py-9"
    >
      <span className="min-w-0">
        <span className="block text-[15px] text-ink-muted">Browse hackathon projects on the</span>
        <span className="mt-1 block text-3xl font-medium tracking-[-0.03em] text-white sm:text-[2.5rem] sm:leading-tight">
          Terminal
        </span>
        <span className="mt-5 block font-mono text-[13px] tracking-normal sm:text-sm" aria-hidden="true">
          <span className="text-[#74c0fc]">visitor@adil</span>
          <span className="text-ink-muted">:~/builds$</span>
          <span className="term-cursor" />
        </span>
      </span>
      <ArrowUpRight size={28} strokeWidth={1.5} className="flex-shrink-0 text-ink-muted transition-colors group-hover:text-white" />
    </button>
  )
}
