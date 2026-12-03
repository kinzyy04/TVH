import type { PortfolioCardItem } from '../config/siteConfig';

export function BrollArtwork({ item }: { item: PortfolioCardItem }) {
  if (item.imageUrl) {
    return (
      <img
        src={item.imageUrl}
        alt={item.title}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  }

  switch (item.variant) {
    /* ================= ROW 1: UI & VISUAL DESIGN ================= */
    case 'dashboard':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0A0A0A] p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#DC3B3E]" />
              <span className="h-1.5 w-10 rounded-full bg-white/25" />
            </div>
            <span className="rounded bg-[#DC3B3E]/20 px-1.5 py-0.5 text-[8px] font-semibold text-[#DC3B3E]">
              +24.8%
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 my-1.5">
            {[42, 68, 91].map((v, i) => (
              <div key={i} className="rounded bg-[#141414] p-1.5 border border-white/5">
                <div className="h-1 w-6 bg-white/20 rounded mb-1" />
                <div className="text-[10px] font-bold text-white">{v}K</div>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 180 42" className="w-full h-10 overflow-visible">
            <defs>
              <linearGradient id="dashGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DC3B3E" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#DC3B3E" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 36 L25 28 L50 32 L78 16 L108 22 L138 8 L180 12 L180 42 L0 42 Z"
              fill="url(#dashGrad)"
            />
            <path
              d="M0 36 L25 28 L50 32 L78 16 L108 22 L138 8 L180 12"
              fill="none"
              stroke="#DC3B3E"
              strokeWidth="2"
            />
          </svg>
        </div>
      );

    case 'mobile-fintech':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#141414] to-black p-3">
          <div className="flex h-full w-28 flex-col justify-between rounded-xl border border-white/15 bg-[#121212] p-2.5 shadow-[0_0_20px_rgba(220,59,62,0.2)]">
            <div className="mx-auto h-1 w-8 rounded-full bg-white/20" />
            <div className="rounded-lg bg-gradient-to-br from-[#DC3B3E] to-[#7a040a] p-2">
              <div className="text-[7px] uppercase tracking-wider text-white/75">Balance</div>
              <div className="text-xs font-bold text-white">$48,920</div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-center rounded bg-[#141414] px-1.5 py-1">
                <span className="h-1.5 w-8 rounded bg-white/30" />
                <span className="text-[7px] text-[#DC3B3E]">-$120</span>
              </div>
              <div className="flex justify-between items-center rounded bg-[#141414] px-1.5 py-1">
                <span className="h-1.5 w-10 rounded bg-white/20" />
                <span className="text-[7px] text-white/70">+$940</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ecommerce':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0A0A0A] p-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <span className="font-display text-xs tracking-widest text-white">NOIR</span>
            <span className="text-[8px] uppercase tracking-widest text-[#DC3B3E]">Drop 09</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto py-1.5">
            <div className="flex flex-col justify-end rounded bg-gradient-to-t from-[#DC3B3E]/30 via-[#141414] to-[#141414] p-2 h-20 border border-white/10">
              <span className="text-[8px] font-semibold text-white">JACKET 01</span>
              <span className="text-[7px] text-[#9A968F]">$340</span>
            </div>
            <div className="flex flex-col justify-end rounded bg-[#141414] p-2 h-20 border border-white/10">
              <span className="text-[8px] font-semibold text-white">BOOT 04</span>
              <span className="text-[7px] text-[#9A968F]">$490</span>
            </div>
          </div>
          <div className="h-3.5 w-full rounded-sm bg-[#DC3B3E] flex items-center justify-center text-[7px] font-bold uppercase tracking-widest text-white">
            Shop Collection
          </div>
        </div>
      );

    case 'ai-studio':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#121212] p-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#DC3B3E]" />
            <span className="text-[8px] font-mono uppercase text-[#9A968F]">SynthAI v4.2</span>
          </div>
          <div className="rounded border border-[#DC3B3E]/40 bg-[#141414] p-2">
            <div className="text-[8px] font-mono text-white/80">&gt; render_cinematic --lut=noir</div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-3/4 bg-[#DC3B3E]" />
            </div>
          </div>
          <div className="flex gap-1.5">
            <span className="flex-1 rounded bg-[#141414] py-1 text-center text-[7px] text-white/70 border border-white/5">
              4K RAW
            </span>
            <span className="flex-1 rounded bg-[#DC3B3E]/20 py-1 text-center text-[7px] text-[#DC3B3E] border border-[#DC3B3E]/40">
              EXPORT
            </span>
          </div>
        </div>
      );

    case 'creator-hub':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0E0E0E] p-3">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full border border-[#DC3B3E] bg-[#141414] flex items-center justify-center text-[8px] font-bold text-[#DC3B3E]">
              P
            </div>
            <div>
              <div className="h-1.5 w-16 rounded bg-white/80 mb-1" />
              <div className="h-1 w-10 rounded bg-white/30" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="aspect-square rounded bg-[#141414] border border-white/10 flex items-center justify-center">
                <div className="h-3 w-3 rounded-full bg-[#DC3B3E]/70" />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[7px] text-[#9A968F]">
            <span>1.4M REACH</span>
            <span className="text-[#DC3B3E]">LIVE</span>
          </div>
        </div>
      );

    case 'vault':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#121212] p-3">
          <div
            className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-35 blur-xl"
            style={{ background: '#DC3B3E' }}
          />
          <div className="flex justify-between items-center">
            <span className="text-[8px] font-mono tracking-widest text-white/70">VAULT // 01</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC3B3E]" />
          </div>
          <div className="my-auto">
            <div className="font-display text-2xl leading-none text-white">OBSIDIAN</div>
            <div className="mt-1 text-[8px] text-[#DC3B3E] font-mono">SECURED ASSET PROTOCOL</div>
          </div>
          <div className="flex gap-1">
            <div className="h-1 flex-1 bg-[#DC3B3E]" />
            <div className="h-1 flex-1 bg-white/15" />
            <div className="h-1 flex-1 bg-white/15" />
          </div>
        </div>
      );

    case 'design-system':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#141414] p-3">
          <div className="text-[8px] font-mono uppercase tracking-widest text-[#9A968F]">
            Tokens / Palette
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            <div className="h-8 rounded bg-[#121212] border border-white/15" />
            <div className="h-8 rounded bg-[#141414] border border-white/15" />
            <div className="h-8 rounded bg-[#DC3B3E]" />
            <div className="h-8 rounded bg-white" />
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-1.5">
            <span className="font-display text-sm text-white">Aa Bb Cc</span>
            <span className="rounded bg-[#121212] px-1.5 py-0.5 text-[7px] text-[#DC3B3E]">UI KIT</span>
          </div>
        </div>
      );

    case 'ott-player':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-t from-black via-[#141414] to-[#1a0507] p-3">
          <div className="flex justify-between items-center">
            <span className="font-display text-xs text-[#DC3B3E] tracking-wider">CINESTREAM</span>
            <span className="text-[7px] border border-white/20 px-1 rounded text-white/80">4K HDR</span>
          </div>
          <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#DC3B3E] bg-[#DC3B3E]/20">
            <div className="ml-0.5 h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white" />
          </div>
          <div className="space-y-1">
            <div className="h-1 w-full rounded-full bg-white/20 overflow-hidden">
              <div className="h-full w-2/3 bg-[#DC3B3E]" />
            </div>
            <div className="flex justify-between text-[7px] text-[#9A968F] font-mono">
              <span>24:18</span>
              <span>38:40</span>
            </div>
          </div>
        </div>
      );

    case 'landing':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#121212] p-3">
          <div className="flex justify-between items-center">
            <div className="h-1.5 w-8 bg-white/80 rounded" />
            <div className="h-2.5 w-10 bg-[#DC3B3E] rounded-sm" />
          </div>
          <div className="my-auto space-y-1.5">
            <div className="font-display text-xl leading-[0.9] text-white">
              BUILD <span className="text-[#DC3B3E]">LOUD.</span>
            </div>
            <div className="h-1 w-24 bg-white/25 rounded" />
            <div className="h-1 w-16 bg-white/15 rounded" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-3 w-12 rounded-sm bg-[#DC3B3E]" />
            <div className="h-3 w-12 rounded-sm border border-white/20" />
          </div>
        </div>
      );

    /* ================= ROW 2: GRAPHIC DESIGN ================= */
    case 'film-poster':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#121212] p-3">
          <div className="absolute inset-0 bg-gradient-to-b from-[#DC3B3E]/35 via-transparent to-black" />
          <div className="relative z-10 text-[7px] tracking-[0.3em] text-white/70 text-center">
            A VISUAL HOUSE FILM
          </div>
          <div className="relative z-10 text-center">
            <div className="font-display text-3xl leading-none tracking-wider text-white">
              MIDNIGHT
            </div>
            <div className="font-display text-lg leading-none tracking-[0.25em] text-[#DC3B3E]">
              CUT
            </div>
          </div>
          <div className="relative z-10 flex justify-between text-[6px] uppercase tracking-widest text-[#9A968F]">
            <span>DIR. TVH</span>
            <span>2026</span>
          </div>
        </div>
      );

    case 'type-poster':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#DC3B3E] p-3 text-black">
          <div className="flex justify-between text-[7px] font-bold uppercase tracking-widest">
            <span>ISSUE 08</span>
            <span>TYPOGRAPHY</span>
          </div>
          <div className="font-display text-4xl leading-[0.82] tracking-tight text-black">
            BOLD
            <br />
            ONLY.
          </div>
          <div className="flex justify-between items-center border-t border-black/30 pt-1 text-[7px] font-bold">
            <span>TVH STUDIO</span>
            <span>008</span>
          </div>
        </div>
      );

    case 'album-cover':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0A0A] p-3">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#DC3B3E]/60 bg-black">
            <div className="h-16 w-16 rounded-full border border-white/15 flex items-center justify-center">
              <div className="h-6 w-6 rounded-full bg-[#DC3B3E]" />
            </div>
          </div>
          <div className="absolute bottom-2 left-3 text-[8px] font-bold tracking-[0.2em] text-white">
            FREQUENCY LP
          </div>
        </div>
      );

    case 'brand-kit':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#141414] p-3">
          <div className="flex justify-between items-center">
            <span className="font-display text-lg text-white tracking-wider">KURO</span>
            <span className="h-3 w-3 rounded-full bg-[#DC3B3E]" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded bg-[#121212] p-2 border border-white/10">
              <div className="text-[7px] text-[#9A968F]">PRIMARY</div>
              <div className="text-[8px] font-mono text-[#DC3B3E]">#DC3B3E</div>
            </div>
            <div className="rounded bg-white p-2 text-black">
              <div className="text-[7px] text-black/60">MONO</div>
              <div className="text-[8px] font-bold">MARK</div>
            </div>
          </div>
          <div className="text-[7px] uppercase tracking-[0.2em] text-[#9A968F]">
            Brand Guidelines v2
          </div>
        </div>
      );

    case 'thumbnail':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1b0507] via-black to-black p-3">
          <div className="inline-flex w-fit rounded bg-[#DC3B3E] px-1.5 py-0.5 text-[7px] font-extrabold uppercase text-white">
            10M+ VIEWS
          </div>
          <div className="my-auto">
            <div className="font-display text-2xl leading-none text-white">
              STOP DOING <span className="text-[#DC3B3E]">THIS.</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[7px] text-[#9A968F]">
            <span>CTR OPTIMIZED</span>
            <span className="text-white font-semibold">14:22</span>
          </div>
        </div>
      );

    case 'social-ad':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#121212] p-3 border-l-4 border-[#DC3B3E]">
          <span className="text-[7px] font-semibold uppercase tracking-[0.22em] text-[#DC3B3E]">
            CAROUSEL 01/05
          </span>
          <div className="font-display text-2xl leading-[0.9] text-white">
            YOUR BRAND DESERVES BETTER.
          </div>
          <div className="flex items-center gap-1">
            <span className="h-1 w-4 bg-[#DC3B3E]" />
            <span className="h-1 w-1.5 bg-white/30" />
            <span className="h-1 w-1.5 bg-white/30" />
          </div>
        </div>
      );

    case 'packaging':
      return (
        <div className="flex h-full w-full items-center justify-between bg-[#0A0A0A] px-4 py-3">
          <div className="flex h-24 w-12 flex-col items-center justify-between rounded-md border border-[#DC3B3E]/60 bg-gradient-to-b from-[#1a1a1a] via-black to-[#DC3B3E]/30 py-2">
            <div className="h-1 w-6 rounded-full bg-white/40" />
            <span className="font-display text-sm tracking-widest text-white -rotate-90">
              VOLT
            </span>
            <span className="text-[6px] font-bold text-[#DC3B3E]">ZERO</span>
          </div>
          <div className="text-right">
            <div className="font-display text-xl text-white">VOLT</div>
            <div className="text-[7px] uppercase tracking-widest text-[#DC3B3E]">330ML CAN</div>
            <div className="mt-1 text-[7px] text-[#9A968F]">MATTE FINISH</div>
          </div>
        </div>
      );

    case 'logo-grid':
      return (
        <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1.5 bg-[#121212] p-2.5">
          <div className="flex items-center justify-center rounded bg-[#141414] border border-white/5">
            <div className="h-5 w-5 rotate-45 border-2 border-[#DC3B3E]" />
          </div>
          <div className="flex items-center justify-center rounded bg-[#141414] border border-white/5">
            <div className="h-5 w-5 rounded-full border-2 border-white" />
          </div>
          <div className="flex items-center justify-center rounded bg-[#141414] border border-white/5">
            <span className="font-display text-base text-[#DC3B3E]">TVH</span>
          </div>
          <div className="flex items-center justify-center rounded bg-[#141414] border border-white/5">
            <div className="h-4 w-6 bg-white/80 skew-x-[-16deg]" />
          </div>
        </div>
      );

    case 'keynote':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-r from-[#DC3B3E]/25 via-black to-black p-3">
          <span className="text-[7px] font-mono text-[#DC3B3E]">LIVE KEYNOTE // NYC</span>
          <div className="font-display text-2xl leading-none text-white">
            VISUAL SUMMIT <span className="text-[#DC3B3E]">26</span>
          </div>
          <div className="h-[1px] w-full bg-gradient-to-r from-[#DC3B3E] to-transparent" />
        </div>
      );

    /* ================= ROW 3: ANIMATED / MOTION & VIDEO ================= */
    case 'timeline':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0A0A0A] p-3">
          <div className="flex justify-between text-[7px] font-mono text-[#9A968F]">
            <span>00:01:14:08</span>
            <span className="text-[#DC3B3E]">REC ●</span>
          </div>
          {/* Timeline tracks */}
          <div className="relative space-y-1.5 py-1">
            <div className="flex gap-1">
              <div className="h-3.5 w-14 rounded-sm bg-[#DC3B3E]/80" />
              <div className="h-3.5 w-20 rounded-sm bg-[#DC3B3E]/45" />
              <div className="h-3.5 flex-1 rounded-sm bg-[#DC3B3E]/70" />
            </div>
            <div className="flex gap-1">
              <div className="h-3 w-8 rounded-sm bg-white/15" />
              <div className="h-3 w-24 rounded-sm bg-white/25" />
              <div className="h-3 flex-1 rounded-sm bg-white/15" />
            </div>
            {/* Animated Playhead */}
            <div className="animate-playhead absolute top-0 bottom-0 left-0 w-[1.5px] bg-white shadow-[0_0_8px_#DC3B3E]" />
          </div>
          <div className="text-[7px] font-mono text-white/60">COLOR GRADE // LUT_RED_04</div>
        </div>
      );

    case 'kinetic':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#121212] p-3">
          <div className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent via-[#DC3B3E]/25 to-transparent" />
          <div className="font-display text-3xl leading-none tracking-wider text-white">
            MOTION
          </div>
          <div className="font-display text-xl leading-none tracking-[0.35em] text-[#DC3B3E]">
            IN FRAME
          </div>
        </div>
      );

    case 'waveform':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#0D0D0D] p-3">
          <div className="flex justify-between text-[7px] font-mono text-[#9A968F]">
            <span>AUDIO SYNC</span>
            <span className="text-[#DC3B3E]">128 BPM</span>
          </div>
          <div className="flex h-14 items-center justify-center gap-1">
            {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45, 0.95, 0.65, 0.8, 0.4, 0.75].map((h, i) => (
              <div
                key={i}
                className="w-1.5 rounded-full bg-[#DC3B3E] origin-center"
                style={{
                  height: `${Math.round(h * 100)}%`,
                  animation: `eq-bar ${0.7 + (i % 4) * 0.2}s ease-in-out ${i * 0.08}s infinite`,
                }}
              />
            ))}
          </div>
          <div className="text-[7px] text-white/50">SFX + MASTERING</div>
        </div>
      );

    case 'reel-frames':
      return (
        <div className="flex h-full w-full items-center justify-center gap-2 bg-[#121212] p-3">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className={`flex h-24 w-14 flex-col justify-between rounded border p-1.5 ${
                idx === 1
                  ? 'border-[#DC3B3E] bg-[#141414] scale-105 shadow-[0_0_16px_rgba(220,59,62,0.3)]'
                  : 'border-white/10 bg-[#0A0A0A] opacity-75'
              }`}
            >
              <div className="h-1 w-4 bg-[#DC3B3E] rounded" />
              <div className="font-display text-xs text-white text-center">0{idx + 1}</div>
              <div className="h-1 w-full bg-white/20 rounded" />
            </div>
          ))}
        </div>
      );

    case 'logo-reveal':
      return (
        <div className="relative flex h-full w-full items-center justify-center bg-[#121212] p-3">
          <div className="animate-pulse-ring absolute h-14 w-14 rounded-full border border-[#DC3B3E]" />
          <div className="animate-orbit absolute h-20 w-20 rounded-full border border-dashed border-[#DC3B3E]/40" />
          <span className="relative z-10 font-display text-2xl tracking-[0.12em] text-[#DC3B3E]">
            TVH
          </span>
        </div>
      );

    case 'hud':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#080808] p-3 font-mono">
          <div className="flex justify-between text-[7px] text-[#DC3B3E]">
            <span>[HUD_VFX]</span>
            <span>60 FPS</span>
          </div>
          <div className="mx-auto relative flex h-14 w-14 items-center justify-center">
            <div className="animate-orbit absolute inset-0 rounded-full border-t-2 border-r-2 border-[#DC3B3E]" />
            <div className="h-6 w-6 rounded-full border border-white/30" />
          </div>
          <div className="flex justify-between text-[7px] text-[#9A968F]">
            <span>TRACK: LOCKED</span>
            <span>Z: 1.04</span>
          </div>
        </div>
      );

    case 'beat-sync':
      return (
        <div className="grid h-full w-full grid-cols-3 gap-1.5 bg-[#121212] p-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className={`rounded flex items-center justify-center border ${
                n % 2 === 0
                  ? 'border-[#DC3B3E]/60 bg-[#DC3B3E]/15'
                  : 'border-white/10 bg-[#141414]'
              }`}
            >
              <span className="font-mono text-[8px] text-white/80">F0{n}</span>
            </div>
          ))}
        </div>
      );

    case 'lower-third':
    default:
      return (
        <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-[#141414] to-black p-3">
          <div className="border-l-2 border-[#DC3B3E] bg-black/85 px-2.5 py-1.5">
            <div className="font-display text-sm tracking-wider text-white">ALEX MERCER</div>
            <div className="text-[7px] uppercase tracking-[0.2em] text-[#DC3B3E]">
              CREATIVE DIRECTOR
            </div>
          </div>
        </div>
      );
  }
}
