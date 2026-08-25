export type SectionType =
  | 'header'
  | 'terminal_card'
  | 'about'
  | 'current_focus'
  | 'experience'
  | 'skills'
  | 'featured_projects'
  | 'github_stats'
  | 'leetcode'
  | 'research'
  | 'open_source'
  | 'education'
  | 'achievements'
  | 'certifications'
  | 'social_links'
  | 'support_me'
  | 'quote'
  | 'custom_markdown'
  | 'footer';

export type TemplatePreset =
  | 'minimal'
  | 'developer'
  | 'recruiter'
  | 'opensource'
  | 'ai-engineer'
  | 'fullstack'
  | 'creative'
  | 'terminal';

export type SkillDisplayMode =
  | 'skillicons'
  | 'badges'
  | 'categorized_grid'
  | 'icon_and_name'
  | 'compact_text';

export type ProjectCardLayout =
  | 'grid'
  | 'horizontal'
  | 'featured_plus_list'
  | 'compact_table'
  | 'minimal_list';

export type BadgeTheme =
  | 'default'
  | 'for-the-badge'
  | 'flat'
  | 'flat-square'
  | 'plastic';

export type StatsWidgetTheme =
  | 'radical'
  | 'tokyonight'
  | 'github_dark'
  | 'dracula'
  | 'nord'
  | 'gruvbox'
  | 'catppuccin_mocha'
  | 'one_dark'
  | 'merko';

export interface SocialLink {
  id: string;
  platform: string; // github, linkedin, twitter, portfolio, email, devto, hashnode, medium, youtube, discord, stackoverflow, etc.
  usernameOrUrl: string;
  label?: string;
  icon?: string;
  badgeStyle?: BadgeTheme;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'database' | 'devops' | 'ai_ml' | 'tools' | 'mobile' | 'cloud' | 'other';
  iconSlug?: string;
  badgeColor?: string;
  logoColor?: string;
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  experienceYears?: number;
}

export interface RepositoryItem {
  name: string;
  fullName: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  topics: string[];
  url: string;
  homepage?: string;
  isFeatured: boolean;
  score?: number;
  selectionReason?: string;
  customDescription?: string;
  techStack?: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate: string; // "Present" or date
  highlights: string[];
  technologies?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  highlights?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer?: string;
  date?: string;
  description: string;
  url?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate?: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface OpenSourceContribution {
  id: string;
  repository: string;
  description: string;
  roleOrType: 'Maintainer' | 'Contributor' | 'Core Member' | 'PR / Feature';
  prCount?: number;
  url?: string;
}

export interface LeetCodeConfig {
  username: string;
  showStatsCard: boolean;
  showSolvedDistribution: boolean;
  showContestRating: boolean;
  showStreak: boolean;
  showContributionGraph: boolean;
  theme: 'dark' | 'light' | 'nordic' | 'radical' | 'unicorn' | 'forest' | 'sunset' | 'cyberpunk';
}

export interface TerminalCardConfig {
  enabled: boolean;
  os: string; // e.g. "Windows 11 / Linux"
  uptime: string; // e.g. "22 years, 6 months, 2 days"
  host: string; // e.g. "Loopr AI"
  role: string; // e.g. "Software Engineer"
  ide: string; // e.g. "Antigravity"
  programmingLanguages: string; // e.g. "Python, TypeScript, JS"
  frameworks: string; // e.g. "React, Next.js"
  spokenLanguages: string; // e.g. "English, Hindi"
  repos?: number; // e.g. 158
  contributedRepos?: number; // e.g. 190
  stars?: number; // e.g. 30
  commits?: number; // e.g. 2338
  followers?: number; // e.g. 42
  linesOfCode?: number; // e.g. 3678495
  linesAdded?: number; // e.g. 9255106
  linesDeleted?: number; // e.g. 5576611
  avatarEffect: 'photo_clean' | 'halftone_ascii' | 'pixel_cyber' | 'subtle_monochrome' | 'pixel_retro' | 'cyber_glow' | 'photo' | 'ascii_simple';
  themeColor: 'cyan' | 'matrix_green' | 'amber' | 'dracula' | 'tokyonight' | 'solar_sunset';
}

export interface GifMediaItem {
  id: string;
  title: string;
  url: string;
  category: 'coding' | 'banners' | 'retro_pixel' | 'anime_lofi' | 'minimal' | 'badges';
  previewUrl?: string;
  author?: string;
  aspectRatio?: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  venueOrJournal?: string;
  year?: string;
  authors?: string[];
  paperUrl?: string;
  codeUrl?: string;
  description?: string;
  citations?: number;
  platform?: 'google_scholar' | 'arxiv' | 'researchgate' | 'orcid' | 'paperswithcode' | 'other';
}

export interface GitHubStatsConfig {
  showStatsCard: boolean;
  showStreakStats: boolean;
  showTopLangs: boolean;
  showActivityGraph: boolean;
  showTrophies: boolean;
  showProfileViews: boolean;
  showSnakeAnimation: boolean;
  snakeTheme: 'github-dark' | 'matrix-green' | 'neon-cyan' | 'vaporwave' | 'sunset-fire';
  show3DContributionCard: boolean;
  showActivityWave: boolean;
  theme: StatsWidgetTheme;
  hideBorder: boolean;
  includeAllCommits: boolean;
  countPrivateContributions: boolean;
  layout: 'side_by_side' | 'stacked' | 'compact';
}

export interface ProfileSection {
  id: string;
  type: SectionType;
  title: string;
  enabled: boolean;
  customContent?: string;
  customImageUrl?: string;
  customImageAlt?: string;
  customImageAlignment?: 'left' | 'center' | 'right';
  // Specific settings based on section type
  settings?: {
    alignment?: 'left' | 'center' | 'right';
    showEmoji?: boolean;
    headerBannerUrl?: string;
    headerBannerStyle?: 'svg_wave' | 'retro_grid' | 'gradient_capsule' | 'minimal_line' | 'terminal_banner' | 'none';
    bannerGreeting?: string;
    bannerSubtext?: string;
    showTypingAnimation?: boolean;
    typingPhrases?: string[];
    showBadges?: boolean;
    badgeStyle?: BadgeTheme;
    customQuote?: string;
    quoteAuthor?: string;
    customImageUrl?: string;
    customImageAlt?: string;
    customImageAlignment?: 'left' | 'center' | 'right';
    supportLinks?: { platform: string; url: string; label: string }[];
  };
}

export interface ProfileIdentity {
  name: string;
  username: string;
  avatarUrl: string;
  headline: string;
  tagline: string;
  bio: string;
  location?: string;
  company?: string;
  website?: string;
  email?: string;
  pronouns?: string;
  developerFingerprint: string; // e.g. "Full-Stack Engineer", "AI/ML Systems Architect", etc.
  fingerprintEvidence?: string[];
}

export interface ProfileThemeConfig {
  preset: TemplatePreset;
  accentColor: string; // Hex e.g. "#3b82f6"
  fontStyle: 'default' | 'serif' | 'mono' | 'geometric';
  headerStyle: 'standard' | 'minimal' | 'terminal' | 'capsule' | 'banner';
  cardStyle: 'bordered' | 'subtle' | 'flat' | 'terminal';
  alignment: 'left' | 'center';
  enableEmojis: boolean;
  sectionDividers: 'none' | 'subtle_line' | 'svg_wave' | 'terminal_dashes';
  skillDisplayMode: SkillDisplayMode;
  projectCardLayout: ProjectCardLayout;
  badgeStyle: BadgeTheme;
  statsTheme: StatsWidgetTheme;
}

export interface ProfileData {
  id: string;
  version: number;
  identity: ProfileIdentity;
  aboutText: string;
  currentFocus: {
    learning?: string[];
    building?: string[];
    collaboratingOn?: string[];
    askingMeAbout?: string[];
    funFact?: string;
  };
  skills: SkillItem[];
  repositories: RepositoryItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  openSource: OpenSourceContribution[];
  research?: ResearchItem[];
  leetcode?: LeetCodeConfig;
  terminalCard?: TerminalCardConfig;
  gifBanner?: {
    url: string;
    placement?: 'header' | 'about' | 'footer';
    height?: number;
    width?: number | string;
    caption?: string;
  };
  socials: SocialLink[];
  statsConfig: GitHubStatsConfig;
  sections: ProfileSection[];
  theme: ProfileThemeConfig;
  metadata: {
    createdAt: string;
    updatedAt: string;
    gitHubFetchedAt?: string;
    resumeUploadedAt?: string;
    aiSynthesizedAt?: string;
    source: 'github' | 'github_resume' | 'scratch' | 'imported';
  };
}

export interface ProfileHealthMetric {
  id: string;
  title: string;
  category: 'identity' | 'projects' | 'skills' | 'activity' | 'formatting' | 'visuals';
  score: number; // 0 to 100
  status: 'excellent' | 'good' | 'warning' | 'critical';
  message: string;
  recommendation: string;
}

export interface ProfileHealthReport {
  overallScore: number;
  metrics: ProfileHealthMetric[];
  strengths: string[];
  improvements: string[];
}
