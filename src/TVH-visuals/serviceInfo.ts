/**
 * TEXT-ONLY SERVICE CARDS (Management Studio)
 * -------------------------------------------
 * Any category whose normalized folder name matches a key below is rendered
 * as a text-only card (ignoring any image/video files in its folder).
 *
 * Key normalization rule:
 *   lowercase -> trim -> replace spaces/underscores with hyphens
 *   e.g. "Brainstorming ideas" -> "brainstorming-ideas"
 *
 * Edit the text below directly to update card taglines, popup copy, or points.
 */

export interface ServiceCTA {
  label: string;
}

export interface ServiceInfo {
  tagline: string;
  body: string;
  points: string[];
  cta?: ServiceCTA;
}

export function normalizeCategoryKey(folderName: string): string {
  return folderName
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-');
}

export const SERVICE_INFO: Record<string, ServiceInfo> = {
  'brainstorming-ideas': {
    tagline: 'Fresh ideas, so you never run out of things to post.',
    body: 'Stuck on what to post next? We sit down with your brand, your audience and what is working right now, and come up with a steady stream of fresh content ideas that actually fit you. Reel concepts, hooks, post angles, series and campaign themes, all in your voice.',
    points: [
      'A list of ready-to-use content ideas every month',
      'Hooks and angles for reels, posts and carousels',
      'Themes and series that keep your page consistent',
      'Ideas matched to your brand, audience and goals',
    ],
  },
  clipping: {
    tagline: 'Turn one long video into many short ones.',
    body: 'Long videos, podcasts, interviews and live sessions hide dozens of great moments. We find the best parts and cut them into short, punchy clips made for Reels, Shorts and other short-form platforms, with clean pacing and captions, so one recording keeps working for you for weeks.',
    points: [
      'The strongest moments picked out of your long video',
      'Vertical clips sized for Reels and Shorts',
      'Captions and tight editing so people keep watching',
      'A batch of clips from a single recording',
    ],
  },
  'content-calendar': {
    tagline: 'A clear plan for what to post, and when.',
    body: 'A content calendar takes the daily "what do I post today?" stress away. We map out your posts for the month ahead: what goes live, on which day, on which platform, and what each post is meant to do. Everything sits in one place, so your page stays active and every post has a purpose.',
    points: [
      'A month-ahead posting plan',
      'Topics, formats and platforms mapped to dates',
      'A balanced mix of useful, brand and promotional content',
      'One simple calendar you can follow or hand to your team',
    ],
  },
  'social-media-management': {
    tagline: 'We run your pages, so you can run your business.',
    body: 'We take care of your social media from start to finish: planning, creating, posting and keeping your pages active and consistent. You focus on your business, and we make sure your brand shows up regularly and looks professional.',
    points: [
      'Content planned and posted for you on a regular schedule',
      'A consistent look and tone across every post',
      'Organised publishing, so nothing is missed or late',
      'One team handling everything, from idea to post',
    ],
  },
  'many-more': {
    tagline: 'There is more we can do for you.',
    body: 'These are just a few of the things we do in the Management Studio. We also handle campaign management, content publishing and scheduling, and content strategy that fits your brand. If you have something specific in mind, tell us and we will shape the service around what you need.',
    points: [],
    cta: {
      label: 'Talk to us',
    },
  },
};

export function getServiceInfo(folderName: string): ServiceInfo | undefined {
  return SERVICE_INFO[normalizeCategoryKey(folderName)];
}
