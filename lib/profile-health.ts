import { ProfileData, ProfileHealthMetric, ProfileHealthReport } from '@/types/profile';

export function evaluateProfileHealth(profile: ProfileData): ProfileHealthReport {
  const metrics: ProfileHealthMetric[] = [];
  const strengths: string[] = [];
  const improvements: string[] = [];

  const identity = profile?.identity || ({} as any);
  const repositories = Array.isArray(profile?.repositories) ? profile.repositories : [];
  const skills = Array.isArray(profile?.skills) ? profile.skills : [];
  const socials = Array.isArray(profile?.socials) ? profile.socials : [];
  const sections = Array.isArray(profile?.sections) ? profile.sections : [];

  // 1. Identity & First Impression
  let identityScore = 20;
  if (identity.name) identityScore += 20;
  if (identity.headline && identity.headline.length > 15) identityScore += 20;
  if (identity.bio && identity.bio.length > 20) identityScore += 20;
  if (identity.developerFingerprint) identityScore += 20;

  metrics.push({
    id: 'identity-completeness',
    title: 'Developer Identity & Headline',
    category: 'identity',
    score: Math.min(100, identityScore),
    status: identityScore >= 80 ? 'excellent' : identityScore >= 60 ? 'good' : 'warning',
    message: identityScore >= 80 ? 'Crystal clear identity and engaging tagline.' : 'Identity details could be more descriptive.',
    recommendation:
      identityScore < 80
        ? 'Add a compelling one-line headline explaining your primary engineering domain.'
        : 'Strong personal headline established.',
  });

  if (identityScore >= 80) {
    strengths.push('Engaging personal identity with distinct developer specialization.');
  } else {
    improvements.push('Refine your headline to highlight your core engineering focus.');
  }

  // 2. Featured Projects
  const featuredRepos = repositories.filter((r) => r && r.isFeatured);
  let projectScore = 0;
  if (featuredRepos.length >= 1) projectScore += 30;
  if (featuredRepos.length >= 3) projectScore += 30;
  if (featuredRepos.some((r) => r && r.homepage)) projectScore += 20;
  if (featuredRepos.every((r) => r && r.description && r.description.length > 25)) projectScore += 20;

  metrics.push({
    id: 'featured-projects',
    title: 'Project Showcase',
    category: 'projects',
    score: Math.min(100, projectScore),
    status: projectScore >= 80 ? 'excellent' : projectScore >= 50 ? 'good' : 'warning',
    message: `${featuredRepos.length} featured repositories spotlighted.`,
    recommendation:
      projectScore < 70
        ? 'Feature at least 3-4 repositories with clear descriptions and live demo links.'
        : 'Repository showcase is well-curated with clear context.',
  });

  if (projectScore >= 70) {
    strengths.push('Solid curation of featured repositories showcasing production code.');
  } else {
    improvements.push('Select 3 to 4 prominent repositories and ensure live demo links are provided.');
  }

  // 3. Skills Coverage
  let skillsScore = 20;
  if (skills.length >= 4) skillsScore += 30;
  if (skills.length >= 8) skillsScore += 30;
  const hasMultipleCategories = new Set(skills.filter((s) => s && s.category).map((s) => s.category)).size >= 3;
  if (hasMultipleCategories) skillsScore += 20;

  const validSkillCount = skills.filter((s) => s && s.name).length;
  const distinctCategories = new Set(skills.filter((s) => s && s.category).map((s) => s.category)).size;

  metrics.push({
    id: 'skills-depth',
    title: 'Technical Stack Diversity',
    category: 'skills',
    score: Math.min(100, skillsScore),
    status: skillsScore >= 80 ? 'excellent' : skillsScore >= 60 ? 'good' : 'warning',
    message: `${validSkillCount} verified technologies across ${distinctCategories} categories.`,
    recommendation:
      skillsScore < 70
        ? 'Add your core programming languages, frameworks, and databases to highlight full-stack capabilities.'
        : 'Comprehensive and balanced technical stack presentation.',
  });

  if (skillsScore >= 70) {
    strengths.push('Well-rounded technical skills representation across frameworks and tooling.');
  } else {
    improvements.push('Categorize skills across frontend, backend, and cloud to show breadth.');
  }

  // 4. Socials & Contact
  let socialScore = 30;
  if (socials.length >= 1) socialScore += 30;
  if (socials.length >= 3) socialScore += 40;

  metrics.push({
    id: 'contact-channels',
    title: 'Socials & Collaboration Channels',
    category: 'activity',
    score: Math.min(100, socialScore),
    status: socialScore >= 70 ? 'excellent' : socialScore >= 50 ? 'good' : 'warning',
    message: `${socials.length} contact channels connected.`,
    recommendation:
      socialScore < 70
        ? 'Add LinkedIn, Twitter/X, or personal website links so collaborators and recruiters can reach you.'
        : 'Clear, direct outreach channels.',
  });

  if (socialScore < 70) {
    improvements.push('Include professional LinkedIn and portfolio links for seamless outreach.');
  } else {
    strengths.push('Multiple direct communication channels prominently displayed.');
  }

  // 5. Section Diversity
  const enabledSections = sections.filter((s) => s && s.enabled);
  let sectionScore = Math.min(100, enabledSections.length * 15);

  metrics.push({
    id: 'section-richness',
    title: 'Profile Sections & Flow',
    category: 'formatting',
    score: sectionScore,
    status: sectionScore >= 75 ? 'excellent' : sectionScore >= 50 ? 'good' : 'warning',
    message: `${enabledSections.length} sections active in narrative flow.`,
    recommendation:
      sectionScore < 70
        ? 'Enable sections like "Current Focus", "GitHub Stats", or "Experience" for a richer narrative.'
        : 'Well-structured narrative layout with high readability.',
  });

  // Calculate overall weighted score
  const totalScore = Math.round(
    metrics.reduce((acc, m) => acc + m.score, 0) / metrics.length
  );

  return {
    overallScore: totalScore,
    metrics,
    strengths,
    improvements,
  };
}
