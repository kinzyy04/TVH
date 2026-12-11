export type StudioId = 'static-studio' | 'motion-studio' | 'management-studio' | 'web-studio';

export interface StudioDefinition {
  id: StudioId;
  title: string;
  tagline: string;
  folder: string;
  categoryOrder?: string[];
}

// Top-level studio folders under `<project root>/visual-assets/` mapped to
// their display names and taglines in row order (Motion, Static, Management, Web).
export const STUDIO_DEFINITIONS: StudioDefinition[] = [
  {
    id: 'motion-studio',
    title: 'Motion Studio',
    tagline: 'Animation, video production and motion graphics.',
    folder: 'motion-studio',
    categoryOrder: ['voice-over-content'],
  },
  {
    id: 'static-studio',
    title: 'Static Studio',
    tagline: 'Design, branding, product visuals and print creatives.',
    folder: 'static-visuals',
  },
  {
    id: 'management-studio',
    title: 'Management Studio',
    tagline: 'Content strategy, social media operations and campaign execution.',
    folder: 'creative-management',
  },
  {
    id: 'web-studio',
    title: 'Web Studio',
    tagline: 'Custom websites, e-commerce platforms and high-converting digital experiences.',
    folder: 'website-development',
  },
];

// Optional folder-name -> display-title overrides so you can customize any
// card title without renaming its folder in `visual-assets/`.
// Example: 'ai-advertisements': 'AI Advertisements'
export const TITLE_OVERRIDES: Record<string, string> = {
  'brainstorming-ideas': 'Brainstorming Ideas',
  clipping: 'Clipping',
  'content-calendar': 'Content Calendar',
  'social-media-management': 'Social Media Management',
  'many-more': 'Many More',
  '1': 'Tohfa — Gifting E-Commerce',
  '2': 'Kesign Studio — Agency Web',
};
