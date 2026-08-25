import { ProfileData, ProfileSection, SkillItem } from '@/types/profile';

// We export the single-section generator helper so both full markdown and section preview can use it
export function generateSingleSectionMarkdown(section: ProfileSection, profile: ProfileData): string {
  switch (section.type) {
    case 'header':
      return renderHeaderSection(section, profile);
    case 'terminal_card':
      return renderTerminalCardSection(section, profile);
    case 'about':
      return renderAboutSection(section, profile);
    case 'current_focus':
      return renderCurrentFocusSection(section, profile);
    case 'skills':
      return renderSkillsSection(section, profile);
    case 'featured_projects':
      return renderProjectsSection(section, profile);
    case 'github_stats':
      return renderStatsSection(section, profile);
    case 'leetcode':
      return renderLeetCodeSection(section, profile);
    case 'research':
      return renderResearchSection(section, profile);
    case 'open_source':
      return renderOpenSourceSection(section, profile);
    case 'experience':
      return renderExperienceSection(section, profile);
    case 'education':
      return renderEducationSection(section, profile);
    case 'achievements':
      return renderAchievementsSection(section, profile);
    case 'certifications':
      return renderCertificationsSection(section, profile);
    case 'social_links':
      return renderSocialLinksSection(section, profile);
    case 'support_me':
      return renderSupportSection(section, profile);
    case 'quote':
      return renderQuoteSection(section, profile);
    case 'custom_markdown':
      return renderCustomMarkdownSection(section, profile);
    case 'footer':
      return renderFooterSection(section, profile);
    default:
      return '';
  }
}

export function generateMarkdown(profile: ProfileData): string {
  const chunks: string[] = [];
  const theme = profile.theme;

  for (const section of profile.sections) {
    if (!section.enabled) continue;

    const sectionContent = generateSingleSectionMarkdown(section, profile);
    if (sectionContent && sectionContent.trim()) {
      chunks.push(sectionContent.trim());
      
      // Divider
      if (theme.sectionDividers === 'subtle_line') {
        chunks.push('\n---\n');
      } else if (theme.sectionDividers === 'svg_wave') {
        chunks.push('\n<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=60&section=header" width="100%" />\n');
      } else if (theme.sectionDividers === 'terminal_dashes') {
        chunks.push('\n# ----------------------------------------------------------------------\n');
      } else {
        chunks.push('\n');
      }
    }
  }

  // Remove trailing divider if any
  let finalMarkdown = chunks.join('\n').trim();
  if (finalMarkdown.endsWith('---')) {
    finalMarkdown = finalMarkdown.slice(0, -3).trim();
  }

  return finalMarkdown;
}

function renderCustomMarkdownSection(section: ProfileSection, profile: ProfileData): string {
  const title = section.title ? `### ${section.title}\n\n` : '';
  const imgUrl = section.settings?.customImageUrl || section.settings?.headerBannerUrl;
  const alignment = section.settings?.customImageAlignment || section.settings?.alignment || 'left';
  const imgAlt = section.settings?.customImageAlt || section.title || 'Custom Section Image';
  
  let imgMarkdown = '';
  if (imgUrl && imgUrl.trim()) {
    imgMarkdown = `<p align="${alignment}"><img src="${imgUrl.trim()}" alt="${imgAlt}" width="100%" /></p>\n\n`;
  }
  
  return `${title}${imgMarkdown}${section.customContent || '<!-- Add your custom Markdown content here -->'}`;
}

function renderHeaderSection(section: ProfileSection, profile: ProfileData): string {
  const { identity, theme } = profile;
  const isCenter = theme.alignment === 'center';
  const cleanName = identity.name || identity.username;
  const headline = identity.headline || identity.developerFingerprint;

  if (theme.preset === 'terminal') {
    return `<div align="left">

\`\`\`bash
$ whoami
> ${cleanName} [${identity.developerFingerprint}]
$ cat /etc/motd
> "${identity.bio || headline}"
\`\`\`

</div>`;
  }

  if (theme.headerStyle === 'capsule' || theme.preset === 'creative' || theme.preset === 'opensource') {
    return `<div align="${theme.alignment}">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=auto&height=220&section=header&text=${encodeURIComponent(
    identity.tagline || `Hi, I'm ${cleanName}`
  )}&fontSize=42&subtext=${encodeURIComponent(headline)}&subfontSize=18&fontColor=ffffff" width="100%" />
</div>`;
  }

  if (theme.headerStyle === 'banner' && section.settings?.headerBannerUrl) {
    return `<div align="${theme.alignment}">
  <img src="${section.settings.headerBannerUrl}" alt="${cleanName}'s Banner" width="100%" />
  <h1>${cleanName}</h1>
  <p><strong>${headline}</strong></p>
</div>`;
  }

  const typingSvg = `https://readme-typing-svg.demolab.com?font=Fira+Code&pause=1000&color=${theme.accentColor.replace(
    '#',
    ''
  )}&center=${isCenter}&vCenter=true&width=500&lines=${encodeURIComponent(
    cleanName
  )};${encodeURIComponent(headline)};${encodeURIComponent(identity.developerFingerprint)}`;

  const gifWidthAttr = profile.gifBanner?.width 
    ? (typeof profile.gifBanner.width === 'number' ? `width="${profile.gifBanner.width}"` : `width="${profile.gifBanner.width}"`)
    : 'width="480"';

  const gifBannerHtml = profile.gifBanner?.url
    ? `<p align="${theme.alignment}"><img src="${profile.gifBanner.url}" alt="Developer Animation" ${gifWidthAttr} /></p>\n\n`
    : '';

  if (isCenter) {
    return `${gifBannerHtml}<div align="center">
  <h1>${identity.tagline || `Hi there 👋, I'm ${cleanName}`}</h1>
  <img src="${typingSvg}" alt="Typing SVG" />
  <p>${identity.bio}</p>
  <p>
    <a href="https://komarev.com/ghpvc/?username=${identity.username}&label=Profile%20Views&color=${theme.accentColor.replace(
      '#',
      ''
    )}&style=flat-square">
      <img src="https://komarev.com/ghpvc/?username=${identity.username}&label=Profile%20Views&color=${theme.accentColor.replace(
        '#',
        ''
      )}&style=flat-square" alt="Profile Views" />
    </a>
  </p>
</div>`;
  }

  return `${gifBannerHtml}# ${identity.tagline || `Hi there 👋, I'm ${cleanName}`}

<img src="${typingSvg}" alt="Typing SVG" />

${identity.bio ? `\n> ${identity.bio}\n` : ''}`;
}

function renderTerminalCardSection(section: ProfileSection, profile: ProfileData): string {
  const { identity, theme } = profile;
  const tc = profile.terminalCard;
  const username = identity.username || 'developer';
  
  const os = tc?.os?.trim();
  const uptime = tc?.uptime?.trim();
  const host = tc?.host?.trim() || identity.company?.trim();
  const role = tc?.role?.trim() || identity.headline?.trim();
  const ide = tc?.ide?.trim();
  const languages = tc?.programmingLanguages?.trim();
  const frameworks = tc?.frameworks?.trim();
  const spoken = tc?.spokenLanguages?.trim();
  
  const repos = tc?.repos ?? (profile.repositories.length || undefined);
  const contributed = tc?.contributedRepos;
  const stars = tc?.stars;
  const commits = tc?.commits;
  const followers = tc?.followers;
  const linesOfCode = tc?.linesOfCode ? tc.linesOfCode.toLocaleString() : undefined;
  const linesAdded = tc?.linesAdded ? tc.linesAdded.toLocaleString() : undefined;
  const linesDeleted = tc?.linesDeleted ? tc.linesDeleted.toLocaleString() : undefined;

  const dotHelper = (label: string, val: string, totalWidth: number = 28) => {
    const dotsCount = Math.max(2, totalWidth - label.length - val.length);
    return '.'.repeat(dotsCount);
  };

  const lines: string[] = [];
  lines.push(`${username} ----------------------------------------------------`);
  
  if (os) lines.push(`. OS: ${dotHelper('OS', os)} ${os}`);
  if (uptime) lines.push(`. Uptime: ${dotHelper('Uptime', uptime)} ${uptime}`);
  if (host) lines.push(`. Host: ${dotHelper('Host', host)} ${host}`);
  if (role) lines.push(`. Role: ${dotHelper('Role', role)} ${role}`);
  if (ide) lines.push(`. IDE: ${dotHelper('IDE', ide)} ${ide}`);
  
  const hasTech = Boolean(languages || frameworks || spoken);
  if (hasTech) {
    lines.push('');
    if (languages) lines.push(`. Languages.Programming: ${dotHelper('Languages.Programming', languages)} ${languages}`);
    if (frameworks) lines.push(`. Frameworks: ${dotHelper('Frameworks', frameworks)} ${frameworks}`);
    if (spoken) lines.push(`. Spoken: ${dotHelper('Spoken', spoken)} ${spoken}`);
  }

  const hasStats = Boolean(repos !== undefined || stars !== undefined || followers !== undefined || commits !== undefined || linesOfCode);
  if (hasStats) {
    lines.push('');
    lines.push('- GitHub Stats -------------------------------------------------');
    
    if (repos !== undefined || stars !== undefined) {
      let repoPart = repos !== undefined ? `. Repos: ... ${repos}` : '';
      if (contributed !== undefined && contributed > 0) {
        repoPart += ` {Contributed: ${contributed}}`;
      }
      let starPart = stars !== undefined ? `Stars: .......... ${stars}` : '';
      if (repoPart && starPart) {
        lines.push(`${repoPart} | ${starPart}`);
      } else {
        lines.push(repoPart || starPart);
      }
    }

    if (commits !== undefined || followers !== undefined) {
      let commitPart = commits !== undefined ? `. Commits: ${dotHelper('Commits', commits.toString(), 18)} ${commits}` : '';
      let followerPart = followers !== undefined ? `Followers: ...... ${followers}` : '';
      if (commitPart && followerPart) {
        lines.push(`${commitPart} | ${followerPart}`);
      } else {
        lines.push(commitPart || followerPart);
      }
    }

    if (linesOfCode) {
      let locStr = `. Lines of Code on GitHub: ${linesOfCode}`;
      if (linesAdded || linesDeleted) {
        locStr += ` ( ${linesAdded || '0'}++, ${linesDeleted || '0'}-- )`;
      }
      lines.push(locStr);
    }
  }

  return `<div align="${theme.alignment}">

\`\`\`yaml
${lines.join('\n')}
\`\`\`

</div>`;
}

function renderAboutSection(section: ProfileSection, profile: ProfileData): string {
  const title = section.title || 'About Me';
  const aboutText = profile.aboutText;
  const isTerminal = profile.theme.preset === 'terminal';

  if (isTerminal) {
    return `### ⚡ \`cat ~/about.md\`\n\n${aboutText}`;
  }

  return `### ${profile.theme.enableEmojis ? '🚀 ' : ''}${title}\n\n${aboutText}`;
}

function renderCurrentFocusSection(section: ProfileSection, profile: ProfileData): string {
  const { currentFocus, theme } = profile;
  const title = section.title || 'Current Focus';
  const lines: string[] = [];

  if (theme.preset === 'terminal') {
    lines.push(`### 🛰️ \`ps -aux | grep focus\`\n`);
  } else {
    lines.push(`### ${theme.enableEmojis ? '🔭 ' : ''}${title}\n`);
  }

  if (currentFocus.learning && currentFocus.learning.length > 0) {
    lines.push(`- 🌱 **Learning & Exploring:** ${currentFocus.learning.join(', ')}`);
  }
  if (currentFocus.building && currentFocus.building.length > 0) {
    lines.push(`- 🔨 **Currently Building:** ${currentFocus.building.join(', ')}`);
  }
  if (currentFocus.collaboratingOn && currentFocus.collaboratingOn.length > 0) {
    lines.push(`- 🤝 **Open to Collaborating On:** ${currentFocus.collaboratingOn.join(', ')}`);
  }
  if (currentFocus.askingMeAbout && currentFocus.askingMeAbout.length > 0) {
    lines.push(`- 💬 **Ask Me About:** ${currentFocus.askingMeAbout.join(', ')}`);
  }
  if (currentFocus.funFact) {
    lines.push(`- ⚡ **Fun Fact:** ${currentFocus.funFact}`);
  }

  if (lines.length === 1) {
    lines.push(`- 🔭 Building high-scale distributed architectures and developer tools.`);
    lines.push(`- 🌱 Continuously expanding modern full-stack and cloud mastery.`);
  }

  return lines.join('\n');
}

function renderSkillsSection(section: ProfileSection, profile: ProfileData): string {
  const { skills: rawSkills, theme } = profile;
  const skills = (rawSkills || []).filter((s) => s && (s.name || s.iconSlug));
  const title = section.title || 'Technical Skills';
  const mode = theme.skillDisplayMode;
  const isCenter = theme.alignment === 'center';

  if (!skills || skills.length === 0) return '';

  const header = `### ${theme.enableEmojis ? '🛠️ ' : ''}${title}\n`;

  if (mode === 'skillicons') {
    const slugs = skills
      .map((s) => s.iconSlug?.toLowerCase() || (s.name ? s.name.toLowerCase().replace(/[^a-z0-9]/g, '') : ''))
      .filter(Boolean)
      .slice(0, 32)
      .join(',');

    const alignTag = isCenter ? '<p align="center">\n  ' : '';
    const endAlignTag = isCenter ? '\n</p>' : '';

    return `${header}
${alignTag}<a href="https://skillicons.dev">
  <img src="https://skillicons.dev/icons?i=${slugs}&perline=12" alt="Skills" />
</a>${endAlignTag}`;
  }

  if (mode === 'badges') {
    const badgeStyle = theme.badgeStyle || 'for-the-badge';
    const badges = skills
      .map((s) => {
        const color = s.badgeColor || '333333';
        const logoColor = s.logoColor || 'white';
        const icon = s.iconSlug || (s.name ? s.name.toLowerCase() : 'code');
        const sName = s.name || 'Skill';
        return `![${sName}](https://img.shields.io/badge/${encodeURIComponent(sName)}-${color}?style=${badgeStyle}&logo=${icon}&logoColor=${logoColor})`;
      })
      .join(' ');

    return `${header}\n${isCenter ? `<div align="center">\n\n${badges}\n\n</div>` : badges}`;
  }

  if (mode === 'categorized_grid') {
    const categories: Record<string, SkillItem[]> = {};
    skills.forEach((s) => {
      const cat = (s.category || 'General').toUpperCase();
      if (!categories[cat]) categories[cat] = [];
      categories[cat].push(s);
    });

    const categoryLines: string[] = [];
    Object.entries(categories).forEach(([cat, catSkills]) => {
      const badges = catSkills
        .map(
          (s) =>
            `\`${s.name || 'Skill'}\``
        )
        .join(' · ');
      categoryLines.push(`- **${cat}:** ${badges}`);
    });

    return `${header}\n${categoryLines.join('\n')}`;
  }

  const skillList = skills.map((s) => `\`${s.name || 'Skill'}\``).join('  •  ');
  return `${header}\n${skillList}`;
}

function renderProjectsSection(section: ProfileSection, profile: ProfileData): string {
  const { repositories: rawRepos, theme } = profile;
  const repositories = (rawRepos || []).filter((r) => r && r.name);
  const title = section.title || 'Featured Projects';
  const featured = repositories.filter((r) => r.isFeatured);
  const projectsToShow = featured.length > 0 ? featured : repositories.slice(0, 4);

  if (projectsToShow.length === 0) return '';

  const header = `### ${theme.enableEmojis ? '📦 ' : ''}${title}\n`;
  const layout = theme.projectCardLayout;

  if (layout === 'compact_table' || layout === 'grid') {
    const rows = projectsToShow.map((p) => {
      const demoLink = p.homepage ? `[Demo ↗](${p.homepage})` : '-';
      const stack = p.techStack && p.techStack.length > 0 ? p.techStack.slice(0, 3).join(', ') : p.language || 'Code';
      const cleanDesc = (p.description || 'Open source project').replace(/\|/g, '-').slice(0, 75);
      return `| [**${p.name}**](${p.url}) | ${cleanDesc} | \`${stack}\` | ⭐ ${p.stars || 0} | ${demoLink} |`;
    });

    return `${header}
| Project | Description | Stack | Stars | Link |
| :--- | :--- | :--- | :---: | :---: |
${rows.join('\n')}`;
  }

  const projectItems = projectsToShow.map((p) => {
    const demo = p.homepage ? ` — [🌐 Live Demo](${p.homepage})` : '';
    const stackBadges = p.techStack && p.techStack.length > 0 ? `\n  - **Tech:** ${p.techStack.map((t) => `\`${t}\``).join(' ')}` : '';
    return `- **[${p.name}](${p.url})**${demo}\n  ${p.description || 'Open-source software project.'}\n  - **Language:** \`${p.language || 'TypeScript'}\` · ⭐ **${p.stars || 0} stars** · 🍴 **${p.forks || 0} forks**${stackBadges}`;
  });

  return `${header}\n${projectItems.join('\n\n')}`;
}

function renderStatsSection(section: ProfileSection, profile: ProfileData): string {
  const { statsConfig, identity, theme } = profile;
  const username = identity.username || 'developer';
  const title = section.title || 'GitHub Analytics';
  const st = statsConfig.theme || theme.statsTheme || 'radical';
  const hideBorder = statsConfig.hideBorder;

  const widgets: string[] = [];

  if (statsConfig.showTrophies) {
    widgets.push(`<p align="${theme.alignment}">
  <a href="https://github.com/ryo-ma/github-profile-trophy">
    <img src="https://github-profile-trophy.vercel.app/?username=${username}&theme=${st}&no-frame=${hideBorder}&no-bg=false&margin_w=4" alt="GitHub Trophies" />
  </a>
</p>`);
  }

  const statCardUrl = `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${st}&hide_border=${hideBorder}&count_private=${statsConfig.countPrivateContributions}&include_all_commits=${statsConfig.includeAllCommits}`;
  const topLangsUrl = `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${st}&hide_border=${hideBorder}`;
  const streakUrl = `https://streak-stats.demolab.com?user=${username}&theme=${st}&hide_border=${hideBorder}`;

  if (statsConfig.layout === 'side_by_side') {
    const rowCards: string[] = [];
    if (statsConfig.showStatsCard) {
      rowCards.push(`<img src="${statCardUrl}" alt="${username}'s GitHub Stats" height="165" />`);
    }
    if (statsConfig.showTopLangs) {
      rowCards.push(`<img src="${topLangsUrl}" alt="Top Languages" height="165" />`);
    }
    if (rowCards.length > 0) {
      widgets.push(`<p align="${theme.alignment}">
  ${rowCards.join('\n  ')}
</p>`);
    }

    if (statsConfig.showStreakStats) {
      widgets.push(`<p align="${theme.alignment}">
  <img src="${streakUrl}" alt="GitHub Streak" />
</p>`);
    }
  } else {
    if (statsConfig.showStatsCard) {
      widgets.push(`<p align="${theme.alignment}"><img src="${statCardUrl}" alt="${username}'s GitHub Stats" /></p>`);
    }
    if (statsConfig.showTopLangs) {
      widgets.push(`<p align="${theme.alignment}"><img src="${topLangsUrl}" alt="Top Languages" /></p>`);
    }
    if (statsConfig.showStreakStats) {
      widgets.push(`<p align="${theme.alignment}"><img src="${streakUrl}" alt="GitHub Streak" /></p>`);
    }
  }

  if (statsConfig.show3DContributionCard) {
    widgets.push(`<p align="${theme.alignment}">
  <img src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${username}&theme=${st}" alt="${username}'s 3D Summary Card" />
</p>`);
  }

  if (statsConfig.showActivityGraph) {
    widgets.push(`<p align="${theme.alignment}">
  <img src="https://github-readme-activity-graph.vercel.app/graph?username=${username}&theme=${st}&hide_border=${hideBorder}" alt="${username}'s Activity Graph" width="100%" />
</p>`);
  }

  if (statsConfig.showSnakeAnimation) {
    widgets.push(`<!-- GitHub Contribution Arcade Snake Animation (Requires .github/workflows/arcade.yml) -->
<p align="${theme.alignment}">
  <img src="https://raw.githubusercontent.com/${username}/${username}/output/github-contribution-grid-snake.svg" alt="Snake animation" width="100%" />
</p>`);
  }

  if (widgets.length === 0) return '';

  return `### ${theme.enableEmojis ? '📊 ' : ''}${title}\n\n${widgets.join('\n\n')}`;
}

function renderLeetCodeSection(section: ProfileSection, profile: ProfileData): string {
  const { leetcode, theme } = profile;
  const username = leetcode?.username || profile.identity.username || 'developer';
  const title = section.title || 'LeetCode & Problem Solving';
  const ltTheme = leetcode?.theme || 'dark';

  const widgets: string[] = [];

  widgets.push(`<p align="${theme.alignment}">
  <a href="https://leetcode.com/${username}/" target="_blank">
    <img src="https://leetcard.jacoblin.cool/${username}?theme=${ltTheme}&font=source_code_pro&ext=heatmap" alt="${username}'s LeetCode Stats" />
  </a>
</p>`);

  return `### ${theme.enableEmojis ? '⚡ ' : ''}${title}\n\n${widgets.join('\n\n')}`;
}

function renderResearchSection(section: ProfileSection, profile: ProfileData): string {
  const { research, theme } = profile;
  const title = section.title || 'Research & Publications';

  if (!research || research.length === 0) {
    return `### ${theme.enableEmojis ? '🔬 ' : ''}${title}

- **Deep Neural Accelerators for Edge Computing** (2024) — _Journal of Systems Architecture_
- **Event-Driven Microservices in Distributed Cloud Environments** (2023) — _IEEE Software_`;
  }

  const items = research.map((r) => {
    const venue = r.venueOrJournal ? ` — _${r.venueOrJournal}_` : '';
    const year = r.year ? ` (${r.year})` : '';
    const authors = r.authors && r.authors.length > 0 ? `\n  - **Authors:** ${r.authors.join(', ')}` : '';
    const paperLink = r.paperUrl ? ` [📄 Read Paper](${r.paperUrl})` : '';
    const codeLink = r.codeUrl ? ` [💻 Code](${r.codeUrl})` : '';
    return `- 📑 **${r.title}**${year}${venue}${authors}${paperLink}${codeLink}`;
  });

  return `### ${theme.enableEmojis ? '🔬 ' : ''}${title}\n\n${items.join('\n\n')}`;
}

function renderOpenSourceSection(section: ProfileSection, profile: ProfileData): string {
  const { openSource, theme } = profile;
  const title = section.title || 'Open Source Contributions';

  if (!openSource || openSource.length === 0) {
    return `### ${theme.enableEmojis ? '🌐 ' : ''}${title}

- Active contributor to the open-source community.
- Maintained repositories focusing on developer experience, libraries, and modular architecture.`;
  }

  const items = openSource.map((os) => {
    const urlText = os.url ? `[${os.repository}](${os.url})` : `**${os.repository}**`;
    return `- **${urlText}** (${os.roleOrType}): ${os.description}`;
  });

  return `### ${theme.enableEmojis ? '🌐 ' : ''}${title}\n\n${items.join('\n')}`;
}

function renderExperienceSection(section: ProfileSection, profile: ProfileData): string {
  const { experience, theme } = profile;
  const title = section.title || 'Experience';

  if (!experience || experience.length === 0) return '';

  const items = experience.map((exp) => {
    const loc = exp.location ? ` • _${exp.location}_` : '';
    const highlights = exp.highlights.map((h) => `  - ${h}`).join('\n');
    const tech = exp.technologies && exp.technologies.length > 0 ? `\n  - **Tech:** ${exp.technologies.join(', ')}` : '';
    return `#### 💼 ${exp.role} @ **${exp.company}**\n_${exp.startDate} – ${exp.endDate}_${loc}\n${highlights}${tech}`;
  });

  return `### ${theme.enableEmojis ? '💼 ' : ''}${title}\n\n${items.join('\n\n')}`;
}

function renderEducationSection(section: ProfileSection, profile: ProfileData): string {
  const { education, theme } = profile;
  const title = section.title || 'Education';

  if (!education || education.length === 0) return '';

  const items = education.map((edu) => {
    const field = edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : '';
    const dates = edu.startDate && edu.endDate ? `\n_${edu.startDate} – ${edu.endDate}_` : '';
    return `- **${edu.degree}${field}** — ${edu.institution}${dates}`;
  });

  return `### ${theme.enableEmojis ? '🎓 ' : ''}${title}\n\n${items.join('\n')}`;
}

function renderAchievementsSection(section: ProfileSection, profile: ProfileData): string {
  const { achievements, theme } = profile;
  const title = section.title || 'Achievements & Honors';

  if (!achievements || achievements.length === 0) return '';

  const items = achievements.map((ach) => {
    const link = ach.url ? ` — [View Details](${ach.url})` : '';
    const issuer = ach.issuer ? ` (${ach.issuer})` : '';
    return `- 🏆 **${ach.title}**${issuer}: ${ach.description}${link}`;
  });

  return `### ${theme.enableEmojis ? '🏆 ' : ''}${title}\n\n${items.join('\n')}`;
}

function renderCertificationsSection(section: ProfileSection, profile: ProfileData): string {
  const { certifications, theme } = profile;
  const title = section.title || 'Certifications';

  if (!certifications || certifications.length === 0) return '';

  const items = certifications.map((cert) => {
    const link = cert.credentialUrl ? ` — [Verify](${cert.credentialUrl})` : '';
    return `- 📜 **${cert.name}** issued by _${cert.issuer}_${link}`;
  });

  return `### ${theme.enableEmojis ? '📜 ' : ''}${title}\n\n${items.join('\n')}`;
}

function renderSocialLinksSection(section: ProfileSection, profile: ProfileData): string {
  const { socials, theme } = profile;
  const title = section.title || 'Connect & Socials';
  const badgeStyle = theme.badgeStyle || 'for-the-badge';

  if (!socials || socials.length === 0) return '';

  const badges = socials
    .map((s) => {
      const platformLower = s.platform.toLowerCase();
      let badgeColor = '0077B5';
      let logoName = platformLower;
      let url = s.usernameOrUrl;

      if (platformLower === 'linkedin') {
        badgeColor = '0A66C2';
        logoName = 'linkedin';
        url = url.startsWith('http') ? url : `https://linkedin.com/in/${url}`;
      } else if (platformLower === 'twitter' || platformLower === 'x') {
        badgeColor = '000000';
        logoName = 'x';
        url = url.startsWith('http') ? url : `https://x.com/${url.replace('@', '')}`;
      } else if (platformLower === 'email' || platformLower === 'gmail') {
        badgeColor = 'EA4335';
        logoName = 'gmail';
        url = url.startsWith('mailto:') ? url : `mailto:${url}`;
      } else if (platformLower === 'leetcode') {
        badgeColor = 'FFA116';
        logoName = 'leetcode';
        url = url.startsWith('http') ? url : `https://leetcode.com/${url}`;
      } else if (platformLower === 'codeforces') {
        badgeColor = '1F8ACB';
        logoName = 'codeforces';
        url = url.startsWith('http') ? url : `https://codeforces.com/profile/${url}`;
      } else if (platformLower === 'hackerrank') {
        badgeColor = '2EC866';
        logoName = 'hackerrank';
        url = url.startsWith('http') ? url : `https://hackerrank.com/${url}`;
      } else if (platformLower === 'kaggle') {
        badgeColor = '20BEFF';
        logoName = 'kaggle';
        url = url.startsWith('http') ? url : `https://kaggle.com/${url}`;
      } else if (platformLower === 'scholar' || platformLower === 'google scholar') {
        badgeColor = '4285F4';
        logoName = 'google-scholar';
        url = url.startsWith('http') ? url : `https://scholar.google.com/citations?user=${url}`;
      } else if (platformLower === 'arxiv') {
        badgeColor = 'B31B1B';
        logoName = 'arxiv';
        url = url.startsWith('http') ? url : `https://arxiv.org/a/${url}`;
      } else if (platformLower === 'huggingface') {
        badgeColor = 'FFD21E';
        logoName = 'huggingface';
        url = url.startsWith('http') ? url : `https://huggingface.co/${url}`;
      } else if (platformLower === 'portfolio' || platformLower === 'website') {
        badgeColor = '3B82F6';
        logoName = 'safari';
        url = url.startsWith('http') ? url : `https://${url}`;
      } else if (platformLower === 'devto') {
        badgeColor = '0A0A0A';
        logoName = 'devdotto';
      } else if (platformLower === 'youtube') {
        badgeColor = 'FF0000';
        logoName = 'youtube';
      } else if (platformLower === 'discord') {
        badgeColor = '5865F2';
        logoName = 'discord';
      } else if (platformLower === 'telegram') {
        badgeColor = '26A5E4';
        logoName = 'telegram';
        url = url.startsWith('http') ? url : `https://t.me/${url.replace('@', '')}`;
      }

      return `<a href="${url}" target="_blank">
  <img src="https://img.shields.io/badge/${encodeURIComponent(s.label || s.platform)}-${badgeColor}?style=${badgeStyle}&logo=${logoName}&logoColor=white" alt="${s.platform}" />
</a>`;
    })
    .join(' ');

  return `### ${theme.enableEmojis ? '📫 ' : ''}${title}

<div align="${theme.alignment}">
  ${badges}
</div>`;
}

function renderSupportSection(section: ProfileSection, profile: ProfileData): string {
  const { theme, identity } = profile;
  const title = section.title || 'Support My Work';

  return `### ${theme.enableEmojis ? '💖 ' : ''}${title}

If you find my open-source projects useful or interesting, consider supporting!

<p align="${theme.alignment}">
  <a href="https://www.buymeacoffee.com/${identity.username}">
    <img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black" alt="Buy Me A Coffee" />
  </a>
  <a href="https://github.com/sponsors/${identity.username}">
    <img src="https://img.shields.io/badge/Sponsor%20on%20GitHub-ea4aaa?style=for-the-badge&logo=github-sponsors&logoColor=white" alt="Sponsor on GitHub" />
  </a>
</p>`;
}

function renderQuoteSection(section: ProfileSection, profile: ProfileData): string {
  const quote = section.settings?.customQuote || '“Simplicity is prerequisite for reliability.”';
  const author = section.settings?.quoteAuthor || 'Edsger W. Dijkstra';
  return `> ${quote}\n>\n> — **${author}**`;
}

function renderFooterSection(section: ProfileSection, profile: ProfileData): string {
  const isCenter = profile.theme.alignment === 'center';
  const tag = isCenter
    ? `<div align="center">\n  <p>Crafted with ❤️ using <a href="https://github.com/thepratik4/github-profile-generator">GitProfile</a></p>\n</div>`
    : `\n---\n_Generated with [GitProfile](https://github.com/thepratik4/github-profile-generator)_`;
  return tag;
}
