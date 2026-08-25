import { ProfileData, ProfileSection, ProfileThemeConfig, TemplatePreset } from '@/types/profile';

export interface TemplateDefinition {
  id: TemplatePreset;
  name: string;
  badge: string;
  description: string;
  bestFor: string;
  themeConfig: ProfileThemeConfig;
  defaultSections: { type: ProfileSection['type']; title: string; enabled: boolean }[];
}

export const TEMPLATE_DEFINITIONS: Record<TemplatePreset, TemplateDefinition> = {
  minimal: {
    id: 'minimal',
    name: 'Minimalist',
    badge: 'Clean & Distraction-Free',
    description: 'Clean typography, low visual noise, and elegant structure focusing strictly on craft and clarity.',
    bestFor: 'Senior Engineers, Tech Leads, Minimalist Developers',
    themeConfig: {
      preset: 'minimal',
      accentColor: '#18181b',
      fontStyle: 'default',
      headerStyle: 'minimal',
      cardStyle: 'flat',
      alignment: 'left',
      enableEmojis: false,
      sectionDividers: 'subtle_line',
      skillDisplayMode: 'compact_text',
      projectCardLayout: 'compact_table',
      badgeStyle: 'flat-square',
      statsTheme: 'github_dark',
    },
    defaultSections: [
      { type: 'header', title: 'Header', enabled: true },
      { type: 'about', title: 'About Me', enabled: true },
      { type: 'skills', title: 'Technical Skills', enabled: true },
      { type: 'social_links', title: 'Connect', enabled: true },
    ],
  },
  developer: {
    id: 'developer',
    name: 'Modern Developer',
    badge: 'Popular Choice',
    description: 'Rich technical badges, structured architecture categories, and deep GitHub analytics widgets.',
    bestFor: 'Software Engineers, Full-Stack Developers, Code Artisans',
    themeConfig: {
      preset: 'developer',
      accentColor: '#3b82f6',
      fontStyle: 'default',
      headerStyle: 'standard',
      cardStyle: 'bordered',
      alignment: 'left',
      enableEmojis: true,
      sectionDividers: 'subtle_line',
      skillDisplayMode: 'skillicons',
      projectCardLayout: 'compact_table',
      badgeStyle: 'for-the-badge',
      statsTheme: 'radical',
    },
    defaultSections: [
      { type: 'header', title: 'Header', enabled: true },
      { type: 'terminal_card', title: 'Cyber Terminal Neofetch Card', enabled: true },
      { type: 'about', title: 'About Me', enabled: true },
      { type: 'skills', title: 'Tech Stack & Skills', enabled: true },
      { type: 'social_links', title: 'Connect With Me', enabled: true },
    ],
  },
  recruiter: {
    id: 'recruiter',
    name: 'Recruiter Focus',
    badge: 'Career & Hiring',
    description: 'Optimized for engineering managers and technical recruiters with impact metrics, career highlights, and clear value proposition.',
    bestFor: 'Job Seekers, Senior ICs, Engineering Consultants',
    themeConfig: {
      preset: 'recruiter',
      accentColor: '#059669',
      fontStyle: 'default',
      headerStyle: 'capsule',
      cardStyle: 'bordered',
      alignment: 'left',
      enableEmojis: true,
      sectionDividers: 'subtle_line',
      skillDisplayMode: 'categorized_grid',
      projectCardLayout: 'compact_table',
      badgeStyle: 'flat',
      statsTheme: 'tokyonight',
    },
    defaultSections: [
      { type: 'header', title: 'Header', enabled: true },
      { type: 'about', title: 'Executive Summary', enabled: true },
      { type: 'experience', title: 'Professional Experience', enabled: true },
      { type: 'skills', title: 'Core Competencies', enabled: true },
      { type: 'achievements', title: 'Key Achievements & Awards', enabled: true },
      { type: 'education', title: 'Education', enabled: true },
      { type: 'social_links', title: 'Contact & Resume', enabled: true },
    ],
  },
  opensource: {
    id: 'opensource',
    name: 'Open Source Champion',
    badge: 'Community & OSS',
    description: 'Highlights contributions, star counts, sponsor links, community badges, and repository metrics.',
    bestFor: 'OSS Maintainers, Core Contributors, Library Authors',
    themeConfig: {
      preset: 'opensource',
      accentColor: '#8b5cf6',
      fontStyle: 'default',
      headerStyle: 'standard',
      cardStyle: 'bordered',
      alignment: 'center',
      enableEmojis: true,
      sectionDividers: 'svg_wave',
      skillDisplayMode: 'skillicons',
      projectCardLayout: 'compact_table',
      badgeStyle: 'for-the-badge',
      statsTheme: 'dracula',
    },
    defaultSections: [
      { type: 'header', title: 'Header', enabled: true },
      { type: 'about', title: 'About My Open Source Work', enabled: true },
      { type: 'skills', title: 'Technologies Used', enabled: true },
      { type: 'support_me', title: 'Support My Work', enabled: true },
      { type: 'social_links', title: 'Get In Touch', enabled: true },
    ],
  },
  'ai-engineer': {
    id: 'ai-engineer',
    name: 'AI / ML Engineer',
    badge: 'AI & Data Science',
    description: 'Tailored for machine learning engineers with model architectures, Hugging Face integrations, and computational research highlights.',
    bestFor: 'AI Engineers, LLM Specialists, Data Scientists, Researchers',
    themeConfig: {
      preset: 'ai-engineer',
      accentColor: '#6366f1',
      fontStyle: 'geometric',
      headerStyle: 'banner',
      cardStyle: 'bordered',
      alignment: 'left',
      enableEmojis: true,
      sectionDividers: 'subtle_line',
      skillDisplayMode: 'badges',
      projectCardLayout: 'compact_table',
      badgeStyle: 'for-the-badge',
      statsTheme: 'catppuccin_mocha',
    },
    defaultSections: [
      { type: 'header', title: 'Header', enabled: true },
      { type: 'about', title: 'AI Research & Engineering', enabled: true },
      { type: 'current_focus', title: 'Current AI Focus', enabled: true },
      { type: 'skills', title: 'ML Frameworks & Tooling', enabled: true },
      { type: 'social_links', title: 'Research & Connect', enabled: true },
    ],
  },
  fullstack: {
    id: 'fullstack',
    name: 'Full Stack Master',
    badge: 'End-to-End Web',
    description: 'Balanced presentation of frontend UI excellence, robust backend services, and cloud infrastructure.',
    bestFor: 'Full-Stack Web Developers, Product Engineers, Indie Hackers',
    themeConfig: {
      preset: 'fullstack',
      accentColor: '#0ea5e9',
      fontStyle: 'default',
      headerStyle: 'standard',
      cardStyle: 'bordered',
      alignment: 'left',
      enableEmojis: true,
      sectionDividers: 'subtle_line',
      skillDisplayMode: 'skillicons',
      projectCardLayout: 'compact_table',
      badgeStyle: 'for-the-badge',
      statsTheme: 'one_dark',
    },
    defaultSections: [
      { type: 'header', title: 'Header', enabled: true },
      { type: 'about', title: 'About Me', enabled: true },
      { type: 'skills', title: 'Full-Stack Ecosystem', enabled: true },
      { type: 'social_links', title: 'Connect & Socials', enabled: true },
    ],
  },
  creative: {
    id: 'creative',
    name: 'Creative & Visual',
    badge: 'Aesthetic & Dynamic',
    description: 'Dynamic animated typing headers, colorful SVG capsules, expressive badges, and personalized aesthetic flourishes.',
    bestFor: 'Creative Technologists, UI/UX Engineers, Frontend Artists',
    themeConfig: {
      preset: 'creative',
      accentColor: '#ec4899',
      fontStyle: 'default',
      headerStyle: 'capsule',
      cardStyle: 'subtle',
      alignment: 'center',
      enableEmojis: true,
      sectionDividers: 'svg_wave',
      skillDisplayMode: 'skillicons',
      projectCardLayout: 'compact_table',
      badgeStyle: 'for-the-badge',
      statsTheme: 'radical',
    },
    defaultSections: [
      { type: 'header', title: 'Header', enabled: true },
      { type: 'quote', title: 'Inspirational Quote', enabled: true },
      { type: 'about', title: 'Who I Am', enabled: true },
      { type: 'skills', title: 'Visual & Code Toolkit', enabled: true },
      { type: 'social_links', title: 'Let’s Create Together', enabled: true },
      { type: 'footer', title: 'Footer', enabled: true },
    ],
  },
  terminal: {
    id: 'terminal',
    name: 'Terminal / Hacker',
    badge: 'CLI Aesthetics',
    description: 'Monospace commands, ASCII banners, matrix vibes, and terminal-inspired outputs for true CLI enthusiasts.',
    bestFor: 'Systems Engineers, Linux Power Users, Cybersecurity Pros, DevOps',
    themeConfig: {
      preset: 'terminal',
      accentColor: '#22c55e',
      fontStyle: 'mono',
      headerStyle: 'terminal',
      cardStyle: 'terminal',
      alignment: 'left',
      enableEmojis: false,
      sectionDividers: 'terminal_dashes',
      skillDisplayMode: 'badges',
      projectCardLayout: 'compact_table',
      badgeStyle: 'flat-square',
      statsTheme: 'gruvbox',
    },
    defaultSections: [
      { type: 'header', title: 'Terminal Init', enabled: true },
      { type: 'terminal_card', title: 'neofetch --developer', enabled: true },
      { type: 'about', title: 'whoami', enabled: true },
      { type: 'current_focus', title: 'ps -aux | grep focus', enabled: true },
      { type: 'skills', title: 'cat /etc/packages.conf', enabled: true },
      { type: 'social_links', title: 'ping --socials', enabled: true },
    ],
  },
};

export function applyTemplateToProfile(profile: ProfileData, templateId: TemplatePreset): ProfileData {
  const template = TEMPLATE_DEFINITIONS[templateId];
  if (!template) return profile;

  // Preserve existing section contents if any
  const existingSectionMap = new Map<string, ProfileSection>();
  (profile.sections || []).forEach((s) => existingSectionMap.set(s.type, s));

  let defaultSecs = [...template.defaultSections];
  // If LeetCode is detected or configured, insert leetcode section automatically
  if (profile.leetcode?.username && !defaultSecs.some((s) => s.type === 'leetcode')) {
    const skillsIdx = defaultSecs.findIndex((s) => s.type === 'skills');
    const insertAt = skillsIdx !== -1 ? skillsIdx + 1 : defaultSecs.length - 1;
    defaultSecs.splice(insertAt, 0, {
      type: 'leetcode',
      title: 'Problem Solving & LeetCode',
      enabled: true,
    });
  }

  const updatedSections: ProfileSection[] = defaultSecs.map((ds, idx) => {
    const existing = existingSectionMap.get(ds.type);
    if (existing) {
      return {
        ...existing,
        title: ds.title,
        enabled: ds.enabled,
      };
    }
    return {
      id: `sec-${ds.type}-${idx}`,
      type: ds.type,
      title: ds.title,
      enabled: ds.enabled,
    };
  });

  return {
    ...profile,
    theme: {
      ...template.themeConfig,
    },
    statsConfig: {
      ...profile.statsConfig,
      theme: template.themeConfig.statsTheme,
    },
    sections: updatedSections,
  };
}
