import { ProfileData } from '@/types/profile';
import { TEMPLATE_DEFINITIONS, applyTemplateToProfile } from './templates';

export function createInitialDemoProfile(): ProfileData {
  const baseProfile: ProfileData = {
    id: 'demo-profile-1',
    version: 1,
    identity: {
      name: 'Alex Rivera',
      username: 'alexrivera',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      headline: 'Full-Stack Software Engineer & Open-Source Creator',
      tagline: "Hi there 👋, I'm Alex Rivera",
      bio: 'Crafting high-scale distributed backends, developer-first tooling, and polished interactive web interfaces.',
      location: 'San Francisco, CA',
      company: 'Distributed Labs / Open Source',
      website: 'https://alexrivera.dev',
      email: 'alex@rivera.dev',
      developerFingerprint: 'Full-Stack Software Engineer',
      fingerprintEvidence: [
        'Active repositories across TypeScript, React, Go, and Rust runtimes.',
        'Production web apps with live deployments, automated CI/CD, and open-source packages.',
      ],
    },
    aboutText: `I am a full-stack engineer and open-source enthusiast focused on building high-performance systems with clean architecture.

- 🔭 Currently architecting **HyperFlow**, an event-driven workflow engine in TypeScript and Go.
- 🌱 Exploring low-latency Rust algorithms, distributed caches, and modern AI agent pipelines.
- 💡 Passionate about developer tooling, fluid UI micro-interactions, and accessible web standards.
- 💬 Reach out to collaborate on innovative software, open-source projects, or developer platforms.`,
    currentFocus: {
      learning: ['Rust Low-Level Memory Models', 'Distributed Raft Consensus', 'AI Agent Orchestration'],
      building: ['HyperFlow Workflow Engine', 'NeuroAgent CLI', 'Canvas UI Kit'],
      collaboratingOn: ['Open-source developer tooling', 'Accessible headless UI libraries'],
      askingMeAbout: ['Full-Stack Architecture', 'TypeScript & Go', 'Web Performance Optimization'],
      funFact: 'I can debug concurrent race conditions faster than my morning espresso brews ☕.',
    },
    skills: [
      { id: 'ts', name: 'TypeScript', category: 'languages', iconSlug: 'ts', badgeColor: '3178C6', logoColor: 'white', level: 'expert' },
      { id: 'react', name: 'React', category: 'frontend', iconSlug: 'react', badgeColor: '61DAFB', logoColor: 'black', level: 'expert' },
      { id: 'nextjs', name: 'Next.js', category: 'frontend', iconSlug: 'nextjs', badgeColor: '000000', logoColor: 'white', level: 'expert' },
      { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', iconSlug: 'tailwind', badgeColor: '06B6D4', logoColor: 'white', level: 'expert' },
      { id: 'nodejs', name: 'Node.js', category: 'backend', iconSlug: 'nodejs', badgeColor: '5FA04E', logoColor: 'white', level: 'advanced' },
      { id: 'go', name: 'Go', category: 'languages', iconSlug: 'go', badgeColor: '00ADD8', logoColor: 'white', level: 'advanced' },
      { id: 'python', name: 'Python', category: 'languages', iconSlug: 'py', badgeColor: '3776AB', logoColor: 'white', level: 'advanced' },
      { id: 'postgres', name: 'PostgreSQL', category: 'database', iconSlug: 'postgres', badgeColor: '4169E1', logoColor: 'white', level: 'advanced' },
      { id: 'redis', name: 'Redis', category: 'database', iconSlug: 'redis', badgeColor: 'DC382D', logoColor: 'white', level: 'advanced' },
      { id: 'docker', name: 'Docker', category: 'devops', iconSlug: 'docker', badgeColor: '2496ED', logoColor: 'white', level: 'intermediate' },
      { id: 'k8s', name: 'Kubernetes', category: 'devops', iconSlug: 'kubernetes', badgeColor: '326CE5', logoColor: 'white', level: 'intermediate' },
      { id: 'aws', name: 'AWS', category: 'cloud', iconSlug: 'aws', badgeColor: '232F3E', logoColor: 'white', level: 'intermediate' },
      { id: 'git', name: 'Git', category: 'tools', iconSlug: 'git', badgeColor: 'F05032', logoColor: 'white', level: 'expert' },
    ],
    repositories: [
      {
        name: 'hyper-flow',
        fullName: 'alexrivera/hyper-flow',
        description: 'Ultra-fast asynchronous distributed workflow engine written in TypeScript and Go with zero-overhead telemetry.',
        stars: 384,
        forks: 42,
        language: 'TypeScript',
        topics: ['typescript', 'workflow', 'distributed-systems', 'go'],
        url: 'https://github.com/alexrivera/hyper-flow',
        homepage: 'https://hyperflow.dev',
        isFeatured: true,
        score: 410,
        selectionReason: 'Most active repository with 384 stars and live production demo.',
        techStack: ['TypeScript', 'Go', 'Docker', 'Redis'],
      },
      {
        name: 'neuro-agent',
        fullName: 'alexrivera/neuro-agent',
        description: 'Autonomous multi-modal coding assistant framework with local model orchestration and real-time execution feedback.',
        stars: 219,
        forks: 31,
        language: 'Python',
        topics: ['python', 'ai-agent', 'gemini', 'llm', 'automation'],
        url: 'https://github.com/alexrivera/neuro-agent',
        isFeatured: true,
        score: 280,
        selectionReason: 'Strong algorithmic complexity and AI orchestration.',
        techStack: ['Python', 'Gemini AI', 'FastAPI', 'PyTorch'],
      },
      {
        name: 'canvas-ui-kit',
        fullName: 'alexrivera/canvas-ui-kit',
        description: 'Accessible, headless design system with fluid physics-based gestures and customizable design tokens.',
        stars: 156,
        forks: 18,
        language: 'TypeScript',
        topics: ['react', 'design-system', 'tailwind', 'accessibility'],
        url: 'https://github.com/alexrivera/canvas-ui-kit',
        homepage: 'https://canvasui.dev',
        isFeatured: true,
        score: 210,
        selectionReason: 'Polished component architecture with 100% test coverage.',
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Storybook'],
      },
      {
        name: 'kv-cache-rs',
        fullName: 'alexrivera/kv-cache-rs',
        description: 'Embedded memory-efficient LRU/LFU cache store with lock-free concurrent access and SIMD optimizations.',
        stars: 92,
        forks: 11,
        language: 'Rust',
        topics: ['rust', 'cache', 'low-latency', 'concurrency'],
        url: 'https://github.com/alexrivera/kv-cache-rs',
        isFeatured: true,
        score: 140,
        selectionReason: 'High-performance low-level systems engineering in Rust.',
        techStack: ['Rust', 'Cargo'],
      },
    ],
    experience: [
      {
        id: 'exp-1',
        company: 'Distributed Labs',
        role: 'Senior Full-Stack Engineer',
        location: 'San Francisco, CA',
        startDate: '2022',
        endDate: 'Present',
        highlights: [
          'Architected high-throughput distributed microservices handling 20k+ RPS with 99.99% uptime.',
          'Spearheaded core frontend migration to Next.js 15 App Router, boosting page load speeds by 42%.',
          'Mentored team of 6 engineers on TypeScript typing discipline and asynchronous event streaming.',
        ],
        technologies: ['TypeScript', 'Next.js', 'Go', 'PostgreSQL', 'Docker'],
      },
      {
        id: 'exp-2',
        company: 'Veloce Tech',
        role: 'Frontend Software Engineer',
        location: 'Austin, TX',
        startDate: '2020',
        endDate: '2022',
        highlights: [
          'Built accessible component design systems used across 4 customer-facing enterprise dashboards.',
          'Reduced web application bundle sizes by 35% using tree-shaking and dynamic code-splitting.',
        ],
        technologies: ['React', 'TypeScript', 'GraphQL', 'Tailwind CSS'],
      },
    ],
    education: [
      {
        id: 'edu-1',
        institution: 'University of California, Berkeley',
        degree: 'B.S. in Computer Science',
        fieldOfStudy: 'Computer Science',
        startDate: '2016',
        endDate: '2020',
        highlights: ['Honors in Distributed Systems', 'President of Open Source Developer Club'],
      },
    ],
    achievements: [
      {
        id: 'ach-1',
        title: 'GitHub Star Contributor',
        issuer: 'GitHub',
        description: 'Recognized for high-impact open-source libraries with over 800+ combined GitHub stars.',
      },
      {
        id: 'ach-2',
        title: '1st Place Hackathon Winner',
        issuer: 'Global Cloud Hackathon',
        description: 'Built real-time serverless stream processing visualizer in 48 hours.',
      },
    ],
    certifications: [
      {
        id: 'cert-1',
        name: 'AWS Certified Solutions Architect',
        issuer: 'Amazon Web Services',
        issueDate: '2023',
        credentialUrl: 'https://aws.amazon.com',
      },
    ],
    openSource: [
      {
        id: 'oss-1',
        repository: 'alexrivera/hyper-flow',
        description: 'Lead author and architect of distributed workflow engine.',
        roleOrType: 'Maintainer',
        prCount: 84,
        url: 'https://github.com/alexrivera/hyper-flow',
      },
      {
        id: 'oss-2',
        repository: 'facebook/react',
        description: 'Submitted documentation and typing fixes for server component hooks.',
        roleOrType: 'Contributor',
        prCount: 3,
        url: 'https://github.com/facebook/react',
      },
    ],
    research: [
      {
        id: 'res-1',
        title: 'HyperFlow: Low-Latency Distributed State Machine Replication in User Space',
        venueOrJournal: 'ACM SIGOPS Operating Systems Review',
        year: '2024',
        authors: ['Alex Rivera', 'Elena Rostova'],
        paperUrl: 'https://arxiv.org',
        codeUrl: 'https://github.com/alexrivera/hyper-flow',
        citations: 28,
        platform: 'arxiv',
      },
      {
        id: 'res-2',
        title: 'Optimizing TypeScript JIT Compilation with Speculative Type Hints',
        venueOrJournal: 'IEEE Transactions on Software Engineering',
        year: '2023',
        authors: ['Alex Rivera'],
        paperUrl: 'https://scholar.google.com',
        citations: 14,
        platform: 'google_scholar',
      },
    ],
    leetcode: {
      username: 'alexrivera',
      showStatsCard: true,
      showSolvedDistribution: true,
      showContestRating: true,
      showStreak: true,
      showContributionGraph: true,
      theme: 'dark',
    },
    terminalCard: {
      enabled: true,
      os: 'Windows 11 / Linux',
      uptime: '22 years, 6 months, 2 days',
      host: 'Distributed Labs',
      role: 'Full-Stack Software Engineer',
      ide: 'Antigravity / VS Code',
      programmingLanguages: 'TypeScript, Go, Python, Rust',
      frameworks: 'React, Next.js, Node.js',
      spokenLanguages: 'English, Spanish',
      repos: 42,
      contributedRepos: 89,
      stars: 851,
      commits: 3420,
      followers: 128,
      linesOfCode: 3678495,
      linesAdded: 9255106,
      linesDeleted: 5576611,
      avatarEffect: 'halftone_ascii',
      themeColor: 'cyan',
    },
    gifBanner: {
      url: 'https://media.giphy.com/media/L1R1tvI9svkIWwpVYr/giphy.gif',
      placement: 'header',
      height: 200,
      caption: 'Retro 8-Bit Pixel Desk',
    },
    socials: [
      { id: 'soc-github', platform: 'GitHub', usernameOrUrl: 'https://github.com/alexrivera', label: 'GitHub' },
      { id: 'soc-linkedin', platform: 'LinkedIn', usernameOrUrl: 'https://linkedin.com/in/alexrivera-dev', label: 'LinkedIn' },
      { id: 'soc-leetcode', platform: 'LeetCode', usernameOrUrl: 'alexrivera', label: 'LeetCode' },
      { id: 'soc-email', platform: 'Email', usernameOrUrl: 'alex@rivera.dev', label: 'Gmail' },
      { id: 'soc-x', platform: 'Twitter', usernameOrUrl: 'https://x.com/alexrivera_dev', label: 'Twitter/X' },
      { id: 'soc-scholar', platform: 'Google Scholar', usernameOrUrl: 'alexrivera_scholar', label: 'Google Scholar' },
      { id: 'soc-portfolio', platform: 'Website', usernameOrUrl: 'https://alexrivera.dev', label: 'Portfolio' },
    ],
    statsConfig: {
      showStatsCard: true,
      showStreakStats: true,
      showTopLangs: true,
      showActivityGraph: false,
      showTrophies: true,
      showProfileViews: true,
      showSnakeAnimation: false,
      snakeTheme: 'matrix-green',
      show3DContributionCard: false,
      showActivityWave: false,
      theme: 'radical',
      hideBorder: false,
      includeAllCommits: true,
      countPrivateContributions: true,
      layout: 'side_by_side',
    },
    sections: [],
    theme: TEMPLATE_DEFINITIONS.developer.themeConfig,
    metadata: {
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      source: 'github',
    },
  };

  return applyTemplateToProfile(baseProfile, 'developer');
}

export function normalizeProfileData(input: any): ProfileData {
  const fallback = createInitialDemoProfile();
  if (!input || typeof input !== 'object') return fallback;

  const sections = Array.isArray(input.sections) && input.sections.length > 0
    ? input.sections.filter((s: any) => s && typeof s === 'object' && s.id)
    : fallback.sections;

  return {
    ...fallback,
    ...input,
    identity: {
      ...fallback.identity,
      ...(input.identity || {}),
    },
    sections: sections.length > 0 ? sections : fallback.sections,
    skills: Array.isArray(input.skills)
      ? input.skills.filter((s: any) => s && typeof s === 'object' && (s.name || s.id))
      : fallback.skills,
    repositories: Array.isArray(input.repositories)
      ? input.repositories.filter((r: any) => r && typeof r === 'object' && r.name)
      : fallback.repositories,
    socials: Array.isArray(input.socials) ? input.socials : fallback.socials,
    theme: input.theme && typeof input.theme === 'object' ? { ...fallback.theme, ...input.theme } : fallback.theme,
    statsConfig: input.statsConfig && typeof input.statsConfig === 'object' ? { ...fallback.statsConfig, ...input.statsConfig } : fallback.statsConfig,
    terminalCard: input.terminalCard && typeof input.terminalCard === 'object' ? { ...fallback.terminalCard, ...input.terminalCard } : fallback.terminalCard,
    currentFocus: input.currentFocus && typeof input.currentFocus === 'object' ? { ...fallback.currentFocus, ...input.currentFocus } : fallback.currentFocus,
  };
}
