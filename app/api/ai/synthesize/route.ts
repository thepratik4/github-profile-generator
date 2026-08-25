import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { ProfileData, TemplatePreset } from '@/types/profile';
import { TEMPLATE_DEFINITIONS, applyTemplateToProfile } from '@/lib/templates';
import { SKILLS_CATALOG } from '@/lib/skills-catalog';

export async function POST(req: NextRequest) {
  try {
    const { githubAnalysis, resumeData, templatePreset = 'developer', tone = 'professional' } = await req.json();

    if (!githubAnalysis || !githubAnalysis.identity) {
      return NextResponse.json({ error: 'GitHub analysis data is required.' }, { status: 400 });
    }

    const identity = { ...githubAnalysis.identity };
    const repositories = [...(githubAnalysis.repositories || [])];
    const skills = [...(githubAnalysis.inferredSkills || [])];
    const topLanguages = githubAnalysis.topLanguages || [];

    // Merge resume if provided
    let experience: any[] = [];
    let education: any[] = [];
    let achievements: any[] = [];
    let certifications: any[] = [];

    if (resumeData) {
      if (resumeData.name) identity.name = resumeData.name;
      if (resumeData.headline) identity.headline = resumeData.headline;
      if (resumeData.location) identity.location = resumeData.location;
      if (resumeData.email) identity.email = resumeData.email;

      experience = resumeData.experience || [];
      education = resumeData.education || [];
      achievements = resumeData.achievements || [];
      certifications = resumeData.certifications || [];

      // Merge resume skills
      if (resumeData.skills && Array.isArray(resumeData.skills)) {
        const existingNames = new Set(skills.map((s) => s.name.toLowerCase()));
        resumeData.skills.forEach((rSkill: any) => {
          if (!existingNames.has(rSkill.name.toLowerCase())) {
            skills.push({
              id: `skill-${skills.length}`,
              name: rSkill.name,
              category: rSkill.category || 'tools',
              level: 'advanced',
            });
            existingNames.add(rSkill.name.toLowerCase());
          }
        });
      }
    }

    // Default social links including detected socials from GitHub
    const detectedSocials = githubAnalysis.detectedSocials || {};
    const socials: any[] = [
      { id: 'soc-github', platform: 'GitHub', usernameOrUrl: `https://github.com/${identity.username}` },
    ];
    if (detectedSocials.linkedin || resumeData?.linkedinUrl) {
      socials.push({ id: 'soc-linkedin', platform: 'LinkedIn', usernameOrUrl: detectedSocials.linkedin || resumeData?.linkedinUrl, label: 'LinkedIn' });
    }
    if (detectedSocials.leetcode) {
      socials.push({ id: 'soc-leetcode', platform: 'LeetCode', usernameOrUrl: detectedSocials.leetcode, label: 'LeetCode' });
    }
    if (detectedSocials.email || identity.email) {
      socials.push({ id: 'soc-email', platform: 'Email', usernameOrUrl: detectedSocials.email || identity.email, label: 'Gmail' });
    }
    if (detectedSocials.twitter) {
      socials.push({ id: 'soc-twitter', platform: 'Twitter', usernameOrUrl: detectedSocials.twitter, label: 'Twitter/X' });
    }
    if (detectedSocials.website || identity.website) {
      socials.push({ id: 'soc-website', platform: 'Website', usernameOrUrl: detectedSocials.website || identity.website, label: 'Portfolio' });
    }

    let aboutText = githubAnalysis.suggestedAbout;
    let currentFocus = {
      learning: topLanguages.slice(0, 2).map((l: any) => l.name),
      building: repositories.slice(0, 2).map((r: any) => r.name),
      collaboratingOn: ['Open-source developer tools', 'Distributed systems'],
      askingMeAbout: [identity.developerFingerprint, ...(topLanguages.slice(0, 2).map((l: any) => l.name))],
      funFact: 'I turn caffeine and curiosity into clean, scalable software architecture.',
    };

    // AI synthesis using Gemini if API key is present
    if (process.env.GEMINI_API_KEY) {
      try {
        const ai = new GoogleGenAI({
          apiKey: process.env.GEMINI_API_KEY,
          httpOptions: { headers: { 'User-Agent': 'GitProfile-App' } },
        });

        const prompt = `You are an elite developer portfolio strategist.
Synthesize the following verified developer facts into a compelling GitHub README "About Me" section and "Current Focus" details.
CRITICAL MANDATE: NEVER invent or hallucinate any employer, degree, metric, or technology not found in the evidence.

Evidence:
- Name: ${identity.name} (@${identity.username})
- Fingerprint: ${identity.developerFingerprint}
- Top Languages: ${topLanguages.map((l: any) => l.name).join(', ')}
- Featured Repositories: ${repositories.slice(0, 4).map((r: any) => `${r.name}: ${r.description}`).join('; ')}
- Experience Highlights: ${experience.map((e) => `${e.role} at ${e.company}`).join('; ') || 'Independent Developer & OSS Contributor'}
- Tone: ${tone}

Return JSON with:
{
  "headline": "A sharp, catchy 1-line developer headline",
  "aboutText": "2-3 short, authentic paragraphs or bullet points introducing the developer",
  "learning": ["item 1", "item 2"],
  "building": ["item 1", "item 2"],
  "collaboratingOn": ["item 1", "item 2"],
  "askingMeAbout": ["item 1", "item 2"],
  "funFact": "Authentic tech/engineering fun fact"
}`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        if (response.text) {
          const aiData = JSON.parse(response.text);
          if (aiData.headline) identity.headline = aiData.headline;
          if (aiData.aboutText) aboutText = aiData.aboutText;
          if (aiData.learning) currentFocus.learning = aiData.learning;
          if (aiData.building) currentFocus.building = aiData.building;
          if (aiData.collaboratingOn) currentFocus.collaboratingOn = aiData.collaboratingOn;
          if (aiData.askingMeAbout) currentFocus.askingMeAbout = aiData.askingMeAbout;
          if (aiData.funFact) currentFocus.funFact = aiData.funFact;
        }
      } catch (aiErr) {
        console.warn('AI profile synthesis failed, using deterministic structure:', aiErr);
      }
    }

    const rawProfile: ProfileData = {
      id: `profile-${Date.now()}`,
      version: 1,
      identity,
      aboutText,
      currentFocus,
      skills,
      repositories,
      experience,
      education,
      achievements,
      certifications,
      openSource: [
        {
          id: 'oss-1',
          repository: repositories[0]?.name || `${identity.username}/core-project`,
          description: repositories[0]?.description || 'Active maintainer and architectural lead.',
          roleOrType: 'Maintainer',
          url: repositories[0]?.url,
        },
      ],
      socials,
      research: [],
      leetcode: {
        username: detectedSocials.leetcode || (githubAnalysis.hasLeetCodeOrProblemSolving ? identity.username : '') || '',
        showStatsCard: Boolean(detectedSocials.leetcode || githubAnalysis.hasLeetCodeOrProblemSolving),
        showSolvedDistribution: true,
        showContestRating: true,
        showStreak: true,
        showContributionGraph: true,
        theme: 'dark',
      },
      terminalCard: {
        enabled: true,
        os: '',
        uptime: '',
        host: identity.company || '',
        role: identity.headline || identity.developerFingerprint || '',
        ide: '',
        programmingLanguages: topLanguages.slice(0, 4).map((l: any) => l.name).join(', ') || '',
        frameworks: '',
        spokenLanguages: '',
        repos: githubAnalysis.publicRepoCount || repositories.length || 0,
        contributedRepos: undefined,
        stars: githubAnalysis.totalStars || 0,
        commits: undefined,
        followers: undefined,
        linesOfCode: undefined,
        linesAdded: undefined,
        linesDeleted: undefined,
        avatarEffect: 'photo_clean',
        themeColor: 'cyan',
      },
      gifBanner: {
        url: 'https://media.giphy.com/media/L1R1tvI9svkIWwpVYr/giphy.gif',
        placement: 'header',
        height: 200,
        caption: 'Retro 8-Bit Pixel Desk',
      },
      statsConfig: {
        showStatsCard: true,
        showStreakStats: true,
        showTopLangs: true,
        showActivityGraph: false,
        showTrophies: false,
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
      theme: TEMPLATE_DEFINITIONS[templatePreset as TemplatePreset]?.themeConfig || TEMPLATE_DEFINITIONS.developer.themeConfig,
      metadata: {
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        gitHubFetchedAt: new Date().toISOString(),
        resumeUploadedAt: resumeData ? new Date().toISOString() : undefined,
        aiSynthesizedAt: new Date().toISOString(),
        source: resumeData ? 'github_resume' : 'github',
      },
    };

    // Apply the chosen template preset
    const finalProfile = applyTemplateToProfile(rawProfile, templatePreset as TemplatePreset);

    return NextResponse.json(finalProfile);
  } catch (error: any) {
    console.error('Synthesis error:', error);
    return NextResponse.json({ error: error.message || 'Failed to synthesize profile.' }, { status: 500 });
  }
}
