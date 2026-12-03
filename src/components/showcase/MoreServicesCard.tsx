import { ArrowUpRight } from 'lucide-react';

export function MoreServicesCard() {
  return (
    <a
      href="#contact"
      data-cursor="expand"
      className="tvh-showcase-snap-item group relative flex aspect-[16/10] w-[260px] sm:w-[290px] md:w-[310px] shrink-0 flex-col justify-between rounded-lg border border-dashed border-[#DC3B3E]/45 bg-[#141414]/60 p-4 transition-all duration-300 hover:scale-[1.04] hover:border-[#DC3B3E] hover:bg-[#181818] hover:shadow-[0_0_24px_rgba(220,59,62,0.22)] focus:outline-none focus-visible:border-[#DC3B3E] focus-visible:ring-2 focus-visible:ring-[#DC3B3E]/50"
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DC3B3E]">
          CUSTOM SCOPE
        </span>
        <ArrowUpRight className="h-4 w-4 text-[#9A968F] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DC3B3E]" />
      </div>

      <div>
        <span className="block font-display text-xl sm:text-2xl tracking-[0.02em] text-[#EAE6DF] transition-colors group-hover:text-[#DC3B3E]">
          + More services
        </span>
        <span className="mt-1 block text-xs text-[#9A968F]">
          Other services available. Ask us.
        </span>
      </div>
    </a>
  );
}
