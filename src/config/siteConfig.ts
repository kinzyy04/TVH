export interface PortfolioCardItem {
  id: string;
  title: string;
  category: string;
  variant: string;
  /**
   * Optional: Drop a real image path (e.g. "/images/work/poster-1.jpg")
   * to automatically replace the coded mockup with your real asset.
   */
  imageUrl?: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  formatComma?: boolean;
}

export interface WhyTvhItem {
  id: string;
  icon: 'users' | 'clock' | 'search-check' | 'trending-up';
  title: string;
  line: string;
}

export const siteConfig = {
  brand: {
    shortName: 'TVH',
    fullName: 'TVH, the Visual House',
    tagline: 'A One-Stop Destination for All Your Creative Needs.',
    subline: 'Video editing. Graphic design. Motion. Web. Branding. Under one roof.',
    introDurationMs: 2600,
  },

  nav: {
    links: [
      { label: 'Work', href: '#work' },
      { label: 'Why TVH', href: '#why-tvh' },
      { label: 'Contact', href: '#contact' },
    ],
    ctaLabel: 'Start a Project',
    ctaHref: '#contact',
  },

  hero: {
    label: 'THE VISUAL HOUSE',
    headline: 'ONE-STOP DESTINATION FOR EVERYTHING VISUAL.',
    subline: 'A One-Stop Destination for All Your Creative Needs.',
    differentiator:
      'Video editing. Graphic design. Motion. Web. Branding. Under one roof.',
    primaryCta: 'Start a Project',
    secondaryCta: 'See Our Work',
    /**
     * Swap in your founder photo by placing `founder.jpg` inside `/public/images/founder.jpg`
     * or changing this path. Until the file exists, a clean "PHOTO HERE" frame is shown.
     */
    founderImage: '/images/founder%20img.jpg',
    founderCaption: 'FOUNDER & CREATIVE DIRECTOR',
  },

  work: {
    label: 'SELECTED WORK',
    headline: 'CRAFTED TO STOP THE SCROLL.',
    subline: 'A rolling reel of brand identity, graphic design, motion, and web development.',
    row1: [
      { id: 'ui-1', title: 'Apex Analytics UI', category: 'SaaS Dashboard', variant: 'dashboard' },
      { id: 'ui-2', title: 'Vortex Pay Mobile', category: 'Fintech App', variant: 'mobile-fintech' },
      { id: 'ui-3', title: 'Noir Atelier Store', category: 'E-Commerce', variant: 'ecommerce' },
      { id: 'ui-4', title: 'SynthAI Studio', category: 'Web App UI', variant: 'ai-studio' },
      { id: 'ui-5', title: 'Pulse Creator Hub', category: 'Platform UI', variant: 'creator-hub' },
      { id: 'ui-6', title: 'Obsidian Vault', category: 'Web3 Interface', variant: 'vault' },
      { id: 'ui-7', title: 'TVH Design System', category: 'UI Architecture', variant: 'design-system' },
      { id: 'ui-8', title: 'CineStream Player', category: 'OTT Interface', variant: 'ott-player' },
      { id: 'ui-9', title: 'Kinetix Agency Web', category: 'Landing Page', variant: 'landing' },
    ] as PortfolioCardItem[],
    row2: [
      { id: 'gd-1', title: 'Midnight Cut', category: 'Film Poster', variant: 'film-poster' },
      { id: 'gd-2', title: 'Redline Type', category: 'Editorial Poster', variant: 'type-poster' },
      { id: 'gd-3', title: 'Frequency LP', category: 'Album Cover', variant: 'album-cover' },
      { id: 'gd-4', title: 'Kuro Brand Kit', category: 'Brand Identity', variant: 'brand-kit' },
      { id: 'gd-5', title: '10M Views Formula', category: 'YouTube Thumbnail', variant: 'thumbnail' },
      { id: 'gd-6', title: 'Drop 04 Campaign', category: 'Social Carousel', variant: 'social-ad' },
      { id: 'gd-7', title: 'Volt Zero Can', category: 'Packaging', variant: 'packaging' },
      { id: 'gd-8', title: 'Monogram Grid', category: 'Logo Marks', variant: 'logo-grid' },
      { id: 'gd-9', title: 'Summit 2026', category: 'Keynote Banner', variant: 'keynote' },
    ] as PortfolioCardItem[],
    row3: [
      { id: 'mo-1', title: '4K Premiere Cut', category: 'Timeline & Grade', variant: 'timeline' },
      { id: 'mo-2', title: 'Kinetic Type Loop', category: 'Motion Graphics', variant: 'kinetic' },
      { id: 'mo-3', title: 'Sonic Waveform', category: 'Audio Reactive', variant: 'waveform' },
      { id: 'mo-4', title: 'Reel Frame Cut', category: 'Short-Form Edit', variant: 'reel-frames' },
      { id: 'mo-5', title: 'TVH Emblem Reveal', category: 'Animated Logo', variant: 'logo-reveal' },
      { id: 'mo-6', title: 'HUD Telemetry', category: 'VFX Overlay', variant: 'hud' },
      { id: 'mo-7', title: 'Beat-Sync Montage', category: 'Rhythm Cut', variant: 'beat-sync' },
      { id: 'mo-8', title: 'Broadcast Lower 3rd', category: 'Motion Package', variant: 'lower-third' },
    ] as PortfolioCardItem[],
  },

  stats: {
    items: [
      { value: 50, suffix: '+', label: 'Happy Clients Served' },
      { value: 500, suffix: '+', label: 'Projects Delivered' },
      { value: 20, suffix: '+', label: 'Regular Clients' },
      { value: 1, suffix: '+', label: 'Years of Experience' },
      { value: 24, suffix: 'h', label: 'Average Turnaround' },
    ] as StatItem[],
  },

  whyTvh: {
    label: 'WHY CHOOSE TVH',
    headline: 'BUILT FOR BRANDS THAT WANT MORE.',
    cards: [
      {
        id: 'no-hiring',
        icon: 'users',
        title: 'No hiring. No overhead. Just great creative.',
        line: 'Get professional creative support without the cost of building an in-house team.',
      },
      {
        id: 'speed',
        icon: 'clock',
        title: 'Good work, without the long wait.',
        line: 'Quick communication, streamlined execution and dependable delivery when you need it.',
      },
      {
        id: 'no-searching',
        icon: 'search-check',
        title: 'No searching. No endless freelancer hunting.',
        line: 'Forget browsing portfolios, filling out forms and chasing different freelancers. Get the creative support you need, all in one place.',
      },
      {
        id: 'scalability',
        icon: 'trending-up',
        title: 'One creative partner. Room to grow.',
        line: 'From a single social media post to complete campaigns, get creative support that grows with your business.',
      },
    ] as WhyTvhItem[],
  },

  cta: {
    label: 'READY WHEN YOU ARE',
    headline: "LET'S MAKE SOMETHING UNFORGETTABLE.",
    subline: 'Tell us what you are building. We will bring the visuals.',
    buttonText: 'Start Your Project',
    email: 'thevisualhouse11@gmail.com',
    whatsappUrl: 'https://wa.me/917851073458',
    services: [
      'The Static Visual',
      'The Motion Visual',
      'Management',
      'Website Development',
    ],
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} TVH — The Visual House. All rights reserved.`,
    socials: [
      { label: 'WhatsApp', href: 'https://wa.me/917851073458' },
      { label: 'Email', href: 'mailto:thevisualhouse11@gmail.com' },
    ],
  },
} as const;
