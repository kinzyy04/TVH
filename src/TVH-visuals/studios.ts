export type StudioId = 'static-studio' | 'motion-studio' | 'management-studio';

export interface StudioDefinition {
  id: StudioId;
  title: string;
  tagline: string;
  folder: string;
}

// Top-level studio folders under `<project root>/visual-assets/` mapped to
// their display names and taglines in row order (Static, Motion, Management).
export const STUDIO_DEFINITIONS: StudioDefinition[] = [
  {
    id: 'static-studio',
    title: 'Static Studio',
    tagline: 'Design, branding, product visuals and print creatives.',
    folder: 'static-visuals',
  },
  {
    id: 'motion-studio',
    title: 'Motion Studio',
    tagline: 'Animation, video production and motion graphics.',
    folder: 'motion-studio',
  },
  {
    id: 'management-studio',
    title: 'Management Studio',
    tagline: 'Content strategy, social media operations and campaign execution.',
    folder: 'creative-management',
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
};
