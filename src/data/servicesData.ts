export type PillarId = 'static-visual' | 'motion-studio' | 'creative-management';

export interface ServiceWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  path: string;
  pillarId: PillarId;
  pillarName: string;
  pillarPath: string;
  name: string;
  shortName: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  h1: string;
  subheadline: string;
  intro: string;
  whoNeedsIt: string[];
  problemsSolved: string[];
  deliverables: string[];
  workflow: ServiceWorkflowStep[];
  faqs: ServiceFaq[];
  relatedServiceSlugs: string[];
  relatedBlogSlugs: string[];
  ctaLabel: string;
}

export interface PillarPageData {
  id: PillarId;
  path: string;
  name: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  h1: string;
  subheadline: string;
  overview: string;
  highlights: string[];
  serviceSlugs: string[];
  ctaLabel: string;
}

export const PILLARS: PillarPageData[] = [
  {
    id: 'static-visual',
    path: '/services/static-visual/',
    name: 'Static Visual',
    seoTitle: 'Static Visual Services | Graphic Design & Brand Creatives — TVH',
    metaDescription:
      'Static Visual services by The Visual House (TVH): graphic design, social media post design, brand creatives, logo identity, AI product visuals, and printables in India.',
    primaryKeyword: 'graphic design and brand creatives',
    h1: 'STATIC VISUAL: GRAPHIC DESIGN & BRAND CREATIVES.',
    subheadline:
      'Scroll-stopping social media creatives, cohesive brand identities, campaign visuals, and print-ready designs built under one roof.',
    overview:
      'Your static visuals are often the first impression a customer has of your brand—whether on an Instagram feed, a festival campaign banner, a restaurant menu, or product packaging. TVH’s Static Visual division brings graphic design, social media post design, logo and visual identity, AI image generation, and printable designs together so your brand looks consistent everywhere.',
    highlights: [
      'Graphic design and social media post design tailored to your brand palette',
      'Logo and visual identity systems built for digital and print clarity',
      'Campaign creatives, promotional banners, and advertising visuals',
      'AI image generation and product visuals refined for commercial use',
      'Print-ready layouts including menus, standees, brochures, and packaging',
    ],
    serviceSlugs: ['graphic-design', 'social-media-design'],
    ctaLabel: 'Discuss Your Design Project',
  },
  {
    id: 'motion-studio',
    path: '/services/motion-studio/',
    name: 'Motion Studio',
    seoTitle: 'Motion Studio | Video Editing, Reels & Motion Graphics — TVH',
    metaDescription:
      'Motion Studio by The Visual House (TVH): professional video editing, Instagram Reel editing, YouTube videos, video clipping, motion graphics, and AI video ads in India.',
    primaryKeyword: 'video editing and motion graphics studio',
    h1: 'MOTION STUDIO: VIDEO EDITING & MOTION GRAPHICS.',
    subheadline:
      'From crisp Instagram Reels and YouTube edits to kinetic typography, motion graphics, and AI video advertisements.',
    overview:
      'Attention on modern platforms belongs to motion. Whether you are a founder building authority on YouTube, a D2C brand running performance Reels, or a podcaster turning two-hour episodes into daily clips, TVH’s Motion Studio handles the entire post-production pipeline—pacing, sound design, colour grading, captions, typography animation, and AI-assisted video ads.',
    highlights: [
      'Professional video editing for YouTube, podcasts, and brand films',
      'High-retention Instagram Reel and YouTube Shorts editing',
      'Long-form to short-form video clipping with clean vertical framing',
      'Motion graphics, logo reveals, and typography animation',
      'AI-generated video content and AI advertisements for fast campaigns',
    ],
    serviceSlugs: [
      'video-editing',
      'reel-editing',
      'youtube-video-editing',
      'video-clipping',
      'motion-graphics',
      'ai-video-ads',
    ],
    ctaLabel: 'Start a Video Project',
  },
  {
    id: 'creative-management',
    path: '/services/creative-management/',
    name: 'Creative Management',
    seoTitle: 'Creative Management | Social Media & Content Planning — TVH',
    metaDescription:
      'Creative Management by The Visual House (TVH): social media management, content planning, brainstorming, publishing, video clipping, and campaign execution in India.',
    primaryKeyword: 'creative management and social media operations',
    h1: 'CREATIVE MANAGEMENT: STRATEGY TO PUBLISHING.',
    subheadline:
      'Consistent social media management, monthly content calendars, brainstorming, and multi-platform distribution without juggling multiple vendors.',
    overview:
      'Great creatives lose impact when publishing is irregular or disconnected from a plan. TVH’s Creative Management bridges strategy and execution: we brainstorm hooks and series tailored to your audience, build monthly content calendars, coordinate static and video deliverables, repurpose long recordings into clips, and publish consistently on schedule.',
    highlights: [
      'End-to-end social media management for brands and creators',
      'Monthly content calendars mapped to dates, formats, and goals',
      'Structured content brainstorming for hooks, series, and campaigns',
      'Consistent publishing, captioning, and scheduling across channels',
      'Integrated video clipping and campaign rollout coordination',
    ],
    serviceSlugs: ['social-media-management', 'video-clipping', 'social-media-design'],
    ctaLabel: 'Plan Your Content With TVH',
  },
];

export const SERVICES: ServicePageData[] = [
  {
    slug: 'video-editing',
    path: '/services/video-editing/',
    pillarId: 'motion-studio',
    pillarName: 'Motion Studio',
    pillarPath: '/services/motion-studio/',
    name: 'Video Editing Services',
    shortName: 'Video Editing',
    seoTitle: 'Video Editing Services in India | Professional Post-Production — TVH',
    metaDescription:
      'Professional video editing services in India by The Visual House (TVH). Clean pacing, colour grading, sound design, and B-roll for creators, brands, and businesses.',
    primaryKeyword: 'video editing services in India',
    h1: 'PROFESSIONAL VIDEO EDITING SERVICES IN INDIA.',
    subheadline:
      'Clean storytelling, sharp pacing, colour grading, and sound design—delivered reliably without hiring an in-house editor.',
    intro:
      'Raw footage rarely holds attention on its own. Whether you shoot talking-head brand explainers, founder stories, product showcases, or educational videos, the edit decides whether viewers watch to the end or scroll away. TVH provides dependable video editing services for businesses, creators, and marketing teams across India and internationally.',
    whoNeedsIt: [
      'Founders and businesses building authority through video content',
      'YouTubers, educators, and podcasters who want consistent post-production',
      'D2C and service brands producing product demos, ads, and launch films',
      'Marketing teams needing a single reliable partner instead of chasing freelancers',
    ],
    problemsSolved: [
      'Unpredictable turnaround times and inconsistent quality from ad-hoc freelancers',
      'Raw recordings sitting unused because editing takes too much internal time',
      'Flat pacing, weak audio, and missing visual B-roll that hurt viewer retention',
      'Disconnected branding across different editors and campaigns',
    ],
    deliverables: [
      'Structured narrative cut with tight pacing and zero dead air',
      'Colour correction and cohesive look matching your brand tone',
      'Audio cleanup, music bed, and subtle SFX for polish',
      'Motion titles, lower thirds, and B-roll integration',
      'Final exports in your required aspect ratios (16:9, 9:16, or 1:1)',
    ],
    workflow: [
      {
        step: '01',
        title: 'Share Raw Footage & Brief',
        detail: 'Send your recordings via Google Drive or Frame/WeTransfer along with reference style notes and goals.',
      },
      {
        step: '02',
        title: 'Story Cut & Pacing',
        detail: 'We assemble the core narrative, trim pauses, and structure the opening hook for retention.',
      },
      {
        step: '03',
        title: 'Motion, Grade & Audio',
        detail: 'We layer B-roll, typography, sound effects, background music, and colour grading.',
      },
      {
        step: '04',
        title: 'Review & Final Delivery',
        detail: 'You review the draft, share any frame-accurate feedback, and receive final ready-to-publish exports.',
      },
    ],
    faqs: [
      {
        question: 'What types of videos does TVH edit?',
        answer:
          'We edit YouTube videos, Instagram Reels, YouTube Shorts, podcast episodes, talking-head explainers, product showcases, brand films, and promotional video ads.',
      },
      {
        question: 'How do I send large raw video files to TVH?',
        answer:
          'You can share a Google Drive, Dropbox, or OneDrive folder link when starting your project. We work remotely with clients across India and worldwide.',
      },
      {
        question: 'Can I book recurring monthly video editing instead of one-off edits?',
        answer:
          'Yes. Many clients pair regular video editing with our Creative Management or Reel Editing services so their weekly content pipeline runs smoothly.',
      },
    ],
    relatedServiceSlugs: ['reel-editing', 'youtube-video-editing', 'video-clipping', 'motion-graphics'],
    relatedBlogSlugs: ['video-editing-cost-india', 'repurpose-long-videos-into-shorts'],
    ctaLabel: 'Discuss Your Video Project',
  },
  {
    slug: 'reel-editing',
    path: '/services/reel-editing/',
    pillarId: 'motion-studio',
    pillarName: 'Motion Studio',
    pillarPath: '/services/motion-studio/',
    name: 'Instagram Reel Editing Services',
    shortName: 'Reel Editing',
    seoTitle: 'Instagram Reel Editing Services | Short-Form Video Editor — TVH',
    metaDescription:
      'Instagram Reel editing and YouTube Shorts editing services by TVH. Hook-first vertical cuts, dynamic captions, beat-sync pacing, and motion graphics for brands and creators.',
    primaryKeyword: 'Instagram Reel editing services',
    h1: 'INSTAGRAM REEL & SHORT-FORM VIDEO EDITING.',
    subheadline:
      'Hook-first vertical edits, crisp captions, sound design, and visual momentum built for Instagram Reels and YouTube Shorts.',
    intro:
      'In short-form video, the first two seconds decide everything. A strong Reel needs more than simple trimming—it needs a visual hook, readable on-screen typography, intentional pacing, and audio that drives watch time. TVH edits short-form vertical videos for creators, personal brands, and businesses looking to grow organically or run paid social ads.',
    whoNeedsIt: [
      'Creators and coaches posting 3–7 Reels or Shorts per week',
      'D2C brands turning product shoots into high-energy vertical ads',
      'Founders recording quick talking-head insights on a phone or camera',
      'Agencies and businesses needing a consistent short-form editing style',
    ],
    problemsSolved: [
      'Low average watch time caused by slow intros and static framing',
      'Generic auto-captions that look messy or clash with your brand',
      'Spending hours editing a single 30-second Reel yourself',
      'Inconsistent visual style across your Instagram grid',
    ],
    deliverables: [
      '9:16 vertical exports optimized for Instagram Reels and YouTube Shorts',
      'Custom kinetic captions styled to match your brand fonts and colours',
      'Hook framing, punch-ins, B-roll cutaways, and visual callouts',
      'Beat-synced cuts, sound effects, and clean voice-over balancing',
      'Optional custom Reel cover frame aligned with your feed aesthetic',
    ],
    workflow: [
      {
        step: '01',
        title: 'Send Clips & Brand Style',
        detail: 'Share your raw clips, brand colours/fonts, and 1–2 reference Reels you like.',
      },
      {
        step: '02',
        title: 'Hook & Pacing Assembly',
        detail: 'We tighten the opening hook, cut filler words, and build a crisp narrative rhythm.',
      },
      {
        step: '03',
        title: 'Captions, SFX & Motion',
        detail: 'We add branded typography, B-roll, sound design, and subtle motion accents.',
      },
      {
        step: '04',
        title: 'Ready-to-Post Delivery',
        detail: 'Receive high-bitrate vertical MP4s ready to upload to Instagram Reels and Shorts.',
      },
    ],
    faqs: [
      {
        question: 'Can you edit Reels shot on an iPhone or Android phone?',
        answer:
          'Yes. Most creator and founder Reels are shot on smartphones. Clean colour balancing, audio enhancement, and sharp pacing make phone footage look studio-grade.',
      },
      {
        question: 'Do you also design the Reel cover thumbnails?',
        answer:
          'Yes, we can include matching cover frames so your Instagram profile grid stays clean and cohesive.',
      },
      {
        question: 'Can one batch of Reels also be used for YouTube Shorts?',
        answer:
          'Absolutely. All Reel edits are delivered in clean 9:16 vertical format without platform watermarks, making them ready for both Instagram Reels and YouTube Shorts.',
      },
    ],
    relatedServiceSlugs: ['video-editing', 'video-clipping', 'motion-graphics', 'social-media-management'],
    relatedBlogSlugs: ['what-makes-a-good-instagram-reel', 'repurpose-long-videos-into-shorts'],
    ctaLabel: 'Start Editing Your Reels',
  },
  {
    slug: 'youtube-video-editing',
    path: '/services/youtube-video-editing/',
    pillarId: 'motion-studio',
    pillarName: 'Motion Studio',
    pillarPath: '/services/motion-studio/',
    name: 'YouTube Video Editing Services',
    shortName: 'YouTube Editing',
    seoTitle: 'YouTube Video Editing Services | Long-Form & Podcast Edits — TVH',
    metaDescription:
      'YouTube video editing services for creators, educators, and podcasts in India. Retention-focused storytelling, chapter graphics, B-roll, and colour grading by TVH.',
    primaryKeyword: 'YouTube video editing services',
    h1: 'YOUTUBE VIDEO EDITING FOR CREATORS & BRANDS.',
    subheadline:
      'Retention-focused long-form editing, clean audio, visual storytelling, and multi-cam podcast cuts that keep viewers watching.',
    intro:
      'Long-form YouTube videos and video podcasts require a different craft than 30-second clips. Viewers stay when the pacing breathes naturally, complex points are reinforced visually, and audio is effortless to listen to. TVH partners with YouTubers, educators, and brand channels to turn raw recordings into polished episodes.',
    whoNeedsIt: [
      'YouTube creators publishing weekly 8–30 minute episodes',
      'Video podcasters recording single or multi-camera interviews',
      'Educators, SaaS brands, and founders building YouTube tutorials and deep dives',
    ],
    problemsSolved: [
      'Retention drop-offs in the first 60 seconds and mid-video lulls',
      'Hours lost syncing multi-cam audio, cutting silences, and hunting for B-roll',
      'Inconsistent upload schedules due to post-production bottlenecks',
    ],
    deliverables: [
      'Full 16:9 1080p/4K edit with retention-focused intro hook',
      'Multi-cam switching (for podcasts/interviews) and dynamic framing',
      'Custom chapter cards, lower thirds, and on-screen explainer callouts',
      'Curated B-roll, screen recording zooms, and subtle SFX',
      'Clean loudness-normalized audio and colour grade',
    ],
    workflow: [
      {
        step: '01',
        title: 'Footage & Outline Upload',
        detail: 'Share raw camera/mic files and any script or timestamp notes.',
      },
      {
        step: '02',
        title: 'A-Roll Assembly',
        detail: 'We clean up takes, remove dead air, and lock the narrative flow.',
      },
      {
        step: '03',
        title: 'Visual Layering',
        detail: 'We add B-roll, motion callouts, lower thirds, music beds, and colour.',
      },
      {
        step: '04',
        title: 'Review & Thumbnail Coordination',
        detail: 'Approve the final cut and optionally pair it with custom YouTube thumbnail design.',
      },
    ],
    faqs: [
      {
        question: 'Do you edit multi-camera podcast episodes?',
        answer:
          'Yes. We sync multi-cam video and separate audio tracks, cut naturally between speakers, and can also extract vertical clips via our Video Clipping service.',
      },
      {
        question: 'Can TVH also create Shorts from my YouTube videos?',
        answer:
          'Yes—pairing YouTube Video Editing with our Video Clipping service lets you turn every long episode into 5–10+ vertical Shorts and Reels.',
      },
    ],
    relatedServiceSlugs: ['video-editing', 'video-clipping', 'reel-editing', 'graphic-design'],
    relatedBlogSlugs: ['repurpose-long-videos-into-shorts', 'video-editing-cost-india'],
    ctaLabel: 'Discuss Your YouTube Channel',
  },
  {
    slug: 'video-clipping',
    path: '/services/video-clipping/',
    pillarId: 'motion-studio',
    pillarName: 'Motion Studio',
    pillarPath: '/services/motion-studio/',
    name: 'Video Clipping Services',
    shortName: 'Video Clipping',
    seoTitle: 'Video Clipping Services | Long-Form to Short-Form Clips — TVH',
    metaDescription:
      'Video clipping services by The Visual House (TVH). Turn podcasts, YouTube videos, webinars, and interviews into punchy vertical Reels and Shorts.',
    primaryKeyword: 'video clipping services',
    h1: 'VIDEO CLIPPING: ONE RECORDING, DOZENS OF CLIPS.',
    subheadline:
      'Turn podcasts, interviews, webinars, and YouTube episodes into punchy vertical clips built for Reels and Shorts.',
    intro:
      'Long videos, podcasts, interviews, and live sessions hide dozens of high-value moments that most audiences never see. Instead of letting a 60-minute recording live in one place, TVH watches through your footage, identifies the strongest standalone insights, and edits them into tight, captioned vertical clips ready for weeks of distribution.',
    whoNeedsIt: [
      'Podcasters and interview hosts who want daily Reels and Shorts from every episode',
      'Founders and speakers with webinar, keynote, or workshop recordings',
      'YouTube creators looking to drive discovery from Shorts back to long-form videos',
    ],
    problemsSolved: [
      'Creating short-form content from scratch every week takes too much filming time',
      'Automated AI clippers often cut mid-sentence or miss context and emotional beats',
      'Raw horizontal footage looks awkward when simply cropped without reframing',
    ],
    deliverables: [
      'Human-curated selection of the strongest moments from your long recording',
      'Clean 9:16 vertical reframing (active speaker tracking / split-screen layouts)',
      'Readable, well-timed captions and headline hooks',
      'Tight pacing with pauses removed so every clip stands on its own',
    ],
    workflow: [
      {
        step: '01',
        title: 'Send Your Long Video',
        detail: 'Share a YouTube link or raw podcast/webinar recording.',
      },
      {
        step: '02',
        title: 'Moment Curation',
        detail: 'We review the recording and select the sharpest hooks, stories, and takeaways.',
      },
      {
        step: '03',
        title: 'Vertical Edit & Captions',
        detail: 'Each clip is reframed for 9:16, tightened, and styled with branded captions.',
      },
      {
        step: '04',
        title: 'Batch Delivery',
        detail: 'Receive an organized folder of ready-to-schedule clips.',
      },
    ],
    faqs: [
      {
        question: 'How is TVH video clipping different from automated AI clipping tools?',
        answer:
          'Automated tools frequently pick weak hooks or cut off thoughts abruptly. Our editors select moments for narrative completeness, reframe speakers cleanly, and pace each clip for human attention.',
      },
      {
        question: 'Can TVH also schedule and publish the clips for us?',
        answer:
          'Yes. Through our Creative Management studio, we can both clip your long videos and manage their publishing schedule.',
      },
    ],
    relatedServiceSlugs: ['reel-editing', 'youtube-video-editing', 'social-media-management'],
    relatedBlogSlugs: ['repurpose-long-videos-into-shorts', 'what-makes-a-good-instagram-reel'],
    ctaLabel: 'Turn Long Videos Into Clips',
  },
  {
    slug: 'graphic-design',
    path: '/services/graphic-design/',
    pillarId: 'static-visual',
    pillarName: 'Static Visual',
    pillarPath: '/services/static-visual/',
    name: 'Graphic Design Services',
    shortName: 'Graphic Design',
    seoTitle: 'Graphic Design Services in India | Brand, Print & Digital — TVH',
    metaDescription:
      'Graphic design services in India by The Visual House (TVH). Logo & visual identity, packaging, menus, event branding, brochures, and print-ready designs.',
    primaryKeyword: 'graphic design services in India',
    h1: 'GRAPHIC DESIGN SERVICES FOR MODERN BRANDS.',
    subheadline:
      'Logo and visual identity systems, packaging, menus, campaign posters, and print-ready designs crafted with precision.',
    intro:
      'Strong graphic design builds instant trust before a word is read. Whether you are launching a new brand, refreshing your packaging, designing a restaurant menu, or preparing standees and backdrops for an event, TVH delivers cohesive, print- and digital-ready graphic design tailored to your business.',
    whoNeedsIt: [
      'New and growing businesses needing a cohesive logo and visual identity',
      'Hospitality, retail, and D2C brands needing menus, labels, and packaging',
      'Event organizers and businesses needing posters, standees, and stage backdrops',
      'Brands that want one design partner across both digital and print touchpoints',
    ],
    problemsSolved: [
      'Mismatched fonts, colours, and layouts across different marketing materials',
      'Print files rejected by vendors due to missing bleed, low resolution, or wrong colour profiles',
      'Slow turnaround when coordinating separate freelancers for logos, menus, and posters',
    ],
    deliverables: [
      'Logo marks and foundational visual identity guidelines',
      'Print-ready PDF/CMYK files with proper bleed and margins (menus, flyers, standees, packaging)',
      'High-resolution digital exports for web and social distribution',
      'Organized source files upon project completion',
    ],
    workflow: [
      {
        step: '01',
        title: 'Discovery & Visual Direction',
        detail: 'We align on your brand personality, audience, and where the designs will be used.',
      },
      {
        step: '02',
        title: 'Concept Exploration',
        detail: 'We craft clean layout and visual concepts rooted in typography and hierarchy.',
      },
      {
        step: '03',
        title: 'Refinement',
        detail: 'We iterate based on your feedback until every detail feels intentional.',
      },
      {
        step: '04',
        title: 'Print & Digital Handoff',
        detail: 'Receive press-ready print files and crisp digital assets.',
      },
    ],
    faqs: [
      {
        question: 'Do you provide print-ready files for local printers in India?',
        answer:
          'Yes. All printable designs—menus, standees, brochures, labels, and backdrops—are delivered in print-ready CMYK/PDF formats with proper bleed and crop marks.',
      },
      {
        question: 'Can TVH handle both brand identity and ongoing social media graphics?',
        answer:
          'Yes. Many clients start with logo and visual identity design and continue with our Social Media Design service so every post stays on-brand.',
      },
    ],
    relatedServiceSlugs: ['social-media-design', 'motion-graphics', 'social-media-management'],
    relatedBlogSlugs: ['social-media-design-for-businesses'],
    ctaLabel: 'Start a Design Project',
  },
  {
    slug: 'social-media-design',
    path: '/services/social-media-design/',
    pillarId: 'static-visual',
    pillarName: 'Static Visual',
    pillarPath: '/services/static-visual/',
    name: 'Social Media Graphic Design',
    shortName: 'Social Media Design',
    seoTitle: 'Social Media Graphic Design & Post Design Services — TVH',
    metaDescription:
      'Social media graphic design and post design services by TVH. Custom Instagram carousels, promotional creatives, festival posts, and ad graphics for brands in India.',
    primaryKeyword: 'social media graphic design',
    h1: 'SOCIAL MEDIA POST & CAMPAIGN CREATIVE DESIGN.',
    subheadline:
      'Scroll-stopping Instagram carousels, product promos, festival campaigns, and digital ad creatives built for engagement.',
    intro:
      'Templates make every brand look identical. On crowded feeds like Instagram and LinkedIn, custom social media graphic design helps your brand stand out with clear visual hierarchy, crisp typography, and product-first framing. TVH designs static posts, multi-slide carousels, and performance ad creatives that communicate your offer in seconds.',
    whoNeedsIt: [
      'D2C and retail brands running regular product launches and festive campaigns',
      'Service businesses and B2B brands publishing educational LinkedIn & Instagram carousels',
      'Marketing teams needing high-converting static ad creatives for Meta and Google',
    ],
    problemsSolved: [
      'Overused Canva templates that fail to differentiate your brand',
      'Cluttered promotional graphics where the main message gets lost',
      'Inconsistent sizing across Instagram feed, Stories, and LinkedIn',
    ],
    deliverables: [
      'Custom-designed single posts, multi-slide carousels, and story adaptations',
      'Promotional and performance ad creatives in 4:5, 1:1, and 9:16 formats',
      'Cohesive typography, colour system, and product retouching/compositing',
    ],
    workflow: [
      {
        step: '01',
        title: 'Brief & Copy Alignment',
        detail: 'Share your post topics, product photos, offer details, and brand kit.',
      },
      {
        step: '02',
        title: 'Layout & Visual Design',
        detail: 'We design clean, hierarchy-driven creatives tailored to each platform.',
      },
      {
        step: '03',
        title: 'Review & Resize',
        detail: 'Approve the designs and get adapted sizes for Stories or ads as needed.',
      },
    ],
    faqs: [
      {
        question: 'Can you design a monthly pack of social media posts?',
        answer:
          'Yes. You can book ongoing monthly creative packs or pair Social Media Design with our Creative Management service for full content planning and publishing.',
      },
      {
        question: 'Do you also retouch product photos before using them in creatives?',
        answer:
          'Yes, our Static Visual studio handles product photography editing and compositing so your products look sharp inside every promotional graphic.',
      },
    ],
    relatedServiceSlugs: ['graphic-design', 'social-media-management', 'reel-editing'],
    relatedBlogSlugs: ['social-media-design-for-businesses', 'how-to-plan-a-month-of-instagram-content'],
    ctaLabel: 'Order Social Media Creatives',
  },
  {
    slug: 'motion-graphics',
    path: '/services/motion-graphics/',
    pillarId: 'motion-studio',
    pillarName: 'Motion Studio',
    pillarPath: '/services/motion-studio/',
    name: 'Motion Graphics Services',
    shortName: 'Motion Graphics',
    seoTitle: 'Motion Graphics & Typography Animation Services — TVH',
    metaDescription:
      'Motion graphics services by The Visual House (TVH): kinetic typography, logo animation, 2D motion design, and animated social media creatives.',
    primaryKeyword: 'motion graphics services',
    h1: 'MOTION GRAPHICS & TYPOGRAPHY ANIMATION.',
    subheadline:
      'Kinetic typography, animated logo reveals, UI/explainer motion, and dynamic visual packages that elevate your brand.',
    intro:
      'Motion graphics turn abstract ideas, brand messaging, and static assets into kinetic visual experiences. From bold typography animation and logo stings to animated social media creatives and explainer sequences, TVH’s Motion Studio crafts clean, purposeful animation that fits seamlessly into your campaigns.',
    whoNeedsIt: [
      'Brands launching a new product, feature, or identity reveal',
      'Creators and companies needing custom intro stings, lower thirds, and motion packages',
      'Marketing teams wanting animated social ads that outperform static banners',
    ],
    problemsSolved: [
      'Explaining complex features or offers with static text alone',
      'Generic stock motion templates that clash with your brand typography',
      'Low-impact brand reveals at the start or end of videos',
    ],
    deliverables: [
      'Custom logo animations and intro/outro stings',
      'Kinetic typography loops and animated quote/promo reels',
      '2D motion graphics sequences and broadcast-style lower-third packages',
      'Delivered in MP4, WebM, or transparent-alpha MOV where required',
    ],
    workflow: [
      {
        step: '01',
        title: 'Script & Brand Assets',
        detail: 'Share your vector logo, brand guidelines, and key message or voice-over.',
      },
      {
        step: '02',
        title: 'Styleframes & Timing',
        detail: 'We establish the visual look and motion rhythm before full animation.',
      },
      {
        step: '03',
        title: 'Animation & Sound',
        detail: 'We animate keyframed typography/shapes and pair them with clean SFX.',
      },
      {
        step: '04',
        title: 'Multi-Format Export',
        detail: 'Receive crisp exports ready for social, web, or video editing timelines.',
      },
    ],
    faqs: [
      {
        question: 'Can you animate an existing static logo?',
        answer:
          'Yes. Share your vector logo (AI/SVG/EPS/PDF) and we will design a custom reveal that matches your brand personality.',
      },
      {
        question: 'Can motion graphics be combined with live-action video editing?',
        answer:
          'Yes—because both live inside TVH’s Motion Studio, our motion graphics integrate directly into your YouTube edits, Reels, and ads.',
      },
    ],
    relatedServiceSlugs: ['video-editing', 'reel-editing', 'ai-video-ads', 'graphic-design'],
    relatedBlogSlugs: ['what-makes-a-good-instagram-reel'],
    ctaLabel: 'Bring Your Brand Into Motion',
  },
  {
    slug: 'ai-video-ads',
    path: '/services/ai-video-ads/',
    pillarId: 'motion-studio',
    pillarName: 'Motion Studio',
    pillarPath: '/services/motion-studio/',
    name: 'AI Video Advertisement & Generation',
    shortName: 'AI Video Ads',
    seoTitle: 'AI Video Advertisement & AI Video Generation Services — TVH',
    metaDescription:
      'AI video advertisement and AI-generated video content services by TVH. Fast, art-directed concept ads, product visuals, and promotional reels for modern brands.',
    primaryKeyword: 'AI video advertisement',
    h1: 'AI VIDEO ADVERTISEMENTS & VISUAL PRODUCTION.',
    subheadline:
      'Art-directed AI video generation, concept commercials, and high-impact promotional visuals without traditional studio overhead.',
    intro:
      'AI video tools move fast, but raw AI clips rarely look cohesive or brand-safe on their own. At TVH, we combine AI video generation with real creative direction, colour grading, sound design, and motion typography—producing concept commercials, product launch teasers, and social ad variations that feel intentional and sharp.',
    whoNeedsIt: [
      'D2C and e-commerce brands testing multiple ad hooks and visual concepts quickly',
      'Startups needing cinematic launch teasers on lean production timelines',
      'Marketers exploring imaginative visual worlds that would be costly to shoot physically',
    ],
    problemsSolved: [
      'High cost and long lead times of traditional commercial video shoots',
      'Raw AI outputs that look inconsistent, uncanny, or off-brand',
      'Slow creative testing cycles for paid social campaigns',
    ],
    deliverables: [
      'Art-directed AI video ad concepts (15s–45s) in 9:16, 4:5, or 16:9',
      'Human-edited pacing, colour matching, voice-over/SFX, and brand typography',
      'Multiple hook variations ready for Meta, YouTube, or Reels campaigns',
    ],
    workflow: [
      {
        step: '01',
        title: 'Concept & Script',
        detail: 'We define the visual hook, product focus, and ad angle.',
      },
      {
        step: '02',
        title: 'AI Visual Generation',
        detail: 'We generate and curate consistent scenes tailored to your brand aesthetic.',
      },
      {
        step: '03',
        title: 'Editorial & Motion Polish',
        detail: 'We edit, grade, add sound design, and composite your product/logo cleanly.',
      },
      {
        step: '04',
        title: 'Ad-Ready Delivery',
        detail: 'Receive final ad exports ready to launch.',
      },
    ],
    faqs: [
      {
        question: 'Does TVH just send raw AI-generated clips?',
        answer:
          'No. Every AI video project goes through human art direction, editing, sound design, colour grading, and typography so the final ad looks cohesive and professional.',
      },
      {
        question: 'Can you also generate static AI product visuals?',
        answer:
          'Yes. Our Static Visual division handles AI image generation and product compositing for banners, social posts, and ads.',
      },
    ],
    relatedServiceSlugs: ['motion-graphics', 'reel-editing', 'social-media-design'],
    relatedBlogSlugs: ['what-makes-a-good-instagram-reel'],
    ctaLabel: 'Explore AI Video Ads',
  },
  {
    slug: 'social-media-management',
    path: '/services/social-media-management/',
    pillarId: 'creative-management',
    pillarName: 'Creative Management',
    pillarPath: '/services/creative-management/',
    name: 'Social Media Management Services',
    shortName: 'Social Media Management',
    seoTitle: 'Social Media Management Services in India | Content & Strategy — TVH',
    metaDescription:
      'Social media management services in India by The Visual House (TVH). Content brainstorming, monthly calendars, post creation, video clipping, and consistent publishing.',
    primaryKeyword: 'social media management services',
    h1: 'SOCIAL MEDIA MANAGEMENT UNDER ONE ROOF.',
    subheadline:
      'We handle brainstorming, content calendars, static & video production, and consistent publishing so you can focus on your business.',
    intro:
      'Consistency is the hardest part of social media—not because business owners lack ideas, but because planning, designing, editing, and publishing every week takes hours. TVH’s Creative Management connects strategy with production: your content calendar, Reels, static posts, and publishing all happen in one place.',
    whoNeedsIt: [
      'Business owners and founders who want an active, professional social presence without managing 4 freelancers',
      'Growing brands needing a structured monthly content calendar and reliable posting cadence',
      'Creators and podcasts wanting end-to-end clipping, packaging, and distribution',
    ],
    problemsSolved: [
      'Posting randomly only when you have spare time, then going silent for weeks',
      'Separately hiring a strategist, a designer, and a video editor who don’t communicate',
      'Staring at a blank screen wondering what to post next',
    ],
    deliverables: [
      'Monthly content brainstorming: hooks, series, and campaign themes',
      'A clear month-ahead content calendar mapped by date, format, and platform',
      'Coordinated static creatives and short-form video edits',
      'Organised publishing and scheduling so posts go live on time',
    ],
    workflow: [
      {
        step: '01',
        title: 'Brand & Audience Alignment',
        detail: 'We review your goals, voice, past content, and audience.',
      },
      {
        step: '02',
        title: 'Brainstorming & Calendar',
        detail: 'We build your monthly content plan with topics, hooks, and formats.',
      },
      {
        step: '03',
        title: 'Creative Production',
        detail: 'Our Static Visual and Motion Studio teams produce the posts and Reels.',
      },
      {
        step: '04',
        title: 'Approval & Publishing',
        detail: 'You approve the batch and we schedule and publish consistently.',
      },
    ],
    faqs: [
      {
        question: 'What is included in TVH’s social media management?',
        answer:
          'We cover content brainstorming, monthly content planning/calendars, static post design, Reel/video editing or clipping, captioning, and scheduled publishing.',
      },
      {
        question: 'Do I get to review content before it goes live?',
        answer:
          'Yes. Everything is mapped in a clear calendar and shared for your approval before publishing.',
      },
    ],
    relatedServiceSlugs: ['social-media-design', 'reel-editing', 'video-clipping'],
    relatedBlogSlugs: [
      'what-social-media-management-includes',
      'how-to-plan-a-month-of-instagram-content',
    ],
    ctaLabel: 'Let TVH Manage Your Content',
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getPillarById(id: PillarId): PillarPageData | undefined {
  return PILLARS.find((p) => p.id === id);
}
