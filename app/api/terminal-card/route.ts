import { NextRequest, NextResponse } from 'next/server';

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const username = searchParams.get('username')?.trim() || '';
  const avatarUrl = searchParams.get('avatar')?.trim() || (username ? `https://github.com/${username}.png` : '');
  
  // Real user data parameters (empty by default if not supplied)
  const os = searchParams.get('os')?.trim() || '';
  const uptime = searchParams.get('uptime')?.trim() || '';
  const host = searchParams.get('host')?.trim() || '';
  const role = searchParams.get('role')?.trim() || '';
  const ide = searchParams.get('ide')?.trim() || '';
  const languages = searchParams.get('languages')?.trim() || '';
  const frameworks = searchParams.get('frameworks')?.trim() || '';
  const spoken = searchParams.get('spoken')?.trim() || '';
  
  const repos = searchParams.get('repos')?.trim();
  const contributed = searchParams.get('contributed')?.trim();
  const stars = searchParams.get('stars')?.trim();
  const commits = searchParams.get('commits')?.trim();
  const followers = searchParams.get('followers')?.trim();
  const linesOfCode = searchParams.get('linesOfCode')?.trim();
  const linesAdded = searchParams.get('linesAdded')?.trim();
  const linesDeleted = searchParams.get('linesDeleted')?.trim();
  
  const theme = searchParams.get('theme') || 'cyan'; // 'cyan' | 'matrix_green' | 'amber' | 'dracula' | 'tokyonight'

  // Theme color maps
  let accentColor = '#58a6ff'; // cyan default
  let handleColor = '#f0883e'; // orange
  let bgGradientStart = '#0b0f19';
  let bgGradientEnd = '#080c14';
  let borderColor = '#1f293d';
  let dotColor = '#30363d';
  let textColor = '#c9d1d9';
  let greenColor = '#7ee787';
  let redColor = '#f85149';

  if (theme === 'matrix_green') {
    accentColor = '#39d353';
    handleColor = '#26a641';
    borderColor = '#13231b';
    dotColor = '#1f3d2b';
  } else if (theme === 'amber') {
    accentColor = '#f0883e';
    handleColor = '#e3b341';
    borderColor = '#382314';
    dotColor = '#4a2f1b';
  } else if (theme === 'dracula') {
    accentColor = '#bd93f9';
    handleColor = '#ff79c6';
    bgGradientStart = '#282a36';
    bgGradientEnd = '#1e1f29';
    borderColor = '#44475a';
    dotColor = '#6272a4';
  } else if (theme === 'tokyonight') {
    accentColor = '#7aa2f7';
    handleColor = '#bb9af7';
    bgGradientStart = '#1a1b26';
    bgGradientEnd = '#16161e';
    borderColor = '#292e42';
    dotColor = '#414868';
  }

  // Generate dotted leader line
  const makeDotLeader = (label: string, value: string, targetTotalChars: number = 36): string => {
    const dotsCount = Math.max(2, targetTotalChars - label.length - value.length);
    return '.'.repeat(dotsCount);
  };

  // Convert avatar to base64 if possible or use direct href
  let embeddedAvatar = avatarUrl;
  if (avatarUrl) {
    try {
      const avatarRes = await fetch(avatarUrl, { headers: { 'User-Agent': 'GitProfile-App' } });
      if (avatarRes.ok) {
        const buffer = await avatarRes.arrayBuffer();
        const base64 = Buffer.from(buffer).toString('base64');
        const contentType = avatarRes.headers.get('content-type') || 'image/png';
        embeddedAvatar = `data:${contentType};base64,${base64}`;
      }
    } catch (e) {
      // fallback to original url
    }
  }

  // Build dynamic content lines based strictly on user data
  const linesSvg: string[] = [];
  let currentY = 0;
  const lineHeight = 22;

  // Header line
  linesSvg.push(`
    <text x="0" y="${currentY}">
      <tspan class="label-cyan" font-size="14" font-weight="bold">${escapeXml(username || 'developer')}</tspan>
      <tspan class="divider-line"> ----------------------------------------</tspan>
    </text>
  `);

  // System Specs
  const systemEntries = [
    { label: 'OS', val: os },
    { label: 'Uptime', val: uptime },
    { label: 'Host', val: host },
    { label: 'Role', val: role },
    { label: 'IDE', val: ide },
  ].filter((e) => Boolean(e.val));

  for (const entry of systemEntries) {
    currentY += lineHeight;
    linesSvg.push(`
      <text x="0" y="${currentY}">
        <tspan class="label-cyan">. ${escapeXml(entry.label)}:</tspan>
        <tspan class="label-dots"> ${makeDotLeader(entry.label, entry.val, 34)} </tspan>
        <tspan class="val-white">${escapeXml(entry.val)}</tspan>
      </text>
    `);
  }

  // Tech Stack Specs
  const techEntries = [
    { label: 'Languages.Programming', val: languages },
    { label: 'Frameworks', val: frameworks },
    { label: 'Spoken', val: spoken },
  ].filter((e) => Boolean(e.val));

  if (techEntries.length > 0) {
    currentY += 8;
    for (const entry of techEntries) {
      currentY += lineHeight;
      linesSvg.push(`
        <text x="0" y="${currentY}">
          <tspan class="label-cyan">. ${escapeXml(entry.label)}:</tspan>
          <tspan class="label-dots"> ${makeDotLeader(entry.label, entry.val, 34)} </tspan>
          <tspan class="val-white">${escapeXml(entry.val)}</tspan>
        </text>
      `);
    }
  }

  // GitHub Stats Specs
  const hasStats = Boolean(repos !== undefined || stars !== undefined || commits !== undefined || followers !== undefined || linesOfCode);
  if (hasStats) {
    currentY += lineHeight + 6;
    linesSvg.push(`
      <text x="0" y="${currentY}">
        <tspan class="label-cyan" font-weight="bold">- GitHub Stats</tspan>
        <tspan class="divider-line"> ---------------------------------------</tspan>
      </text>
    `);

    if (repos !== undefined || stars !== undefined) {
      currentY += lineHeight;
      let lineParts = '';
      if (repos !== undefined) {
        lineParts += `<tspan class="label-cyan">. Repos:</tspan><tspan class="val-white"> ... ${escapeXml(repos)}</tspan>`;
        if (contributed) {
          lineParts += `<tspan class="val-handle"> {Contributed: ${escapeXml(contributed)}}</tspan>`;
        }
      }
      if (stars !== undefined) {
        if (repos !== undefined) lineParts += `<tspan class="label-dots"> | </tspan>`;
        lineParts += `<tspan class="label-cyan">Stars:</tspan><tspan class="val-white"> .......... ${escapeXml(stars)}</tspan>`;
      }
      linesSvg.push(`<text x="0" y="${currentY}">${lineParts}</text>`);
    }

    if (commits !== undefined || followers !== undefined) {
      currentY += lineHeight;
      let lineParts = '';
      if (commits !== undefined) {
        lineParts += `<tspan class="label-cyan">. Commits:</tspan><tspan class="label-dots"> ${makeDotLeader('Commits', commits, 24)} </tspan><tspan class="val-white">${escapeXml(commits)}</tspan>`;
      }
      if (followers !== undefined) {
        if (commits !== undefined) lineParts += `<tspan class="label-dots"> | </tspan>`;
        lineParts += `<tspan class="label-cyan">Followers:</tspan><tspan class="val-white"> ...... ${escapeXml(followers)}</tspan>`;
      }
      linesSvg.push(`<text x="0" y="${currentY}">${lineParts}</text>`);
    }

    if (linesOfCode) {
      currentY += lineHeight;
      let locParts = `<tspan class="label-cyan">. Lines of Code on GitHub:</tspan><tspan class="val-white"> ${escapeXml(linesOfCode)}</tspan>`;
      if (linesAdded || linesDeleted) {
        locParts += `<tspan class="val-text"> ( </tspan>`;
        if (linesAdded) locParts += `<tspan class="val-green">${escapeXml(linesAdded)}++</tspan>`;
        if (linesAdded && linesDeleted) locParts += `<tspan class="val-text">, </tspan>`;
        if (linesDeleted) locParts += `<tspan class="val-red">${escapeXml(linesDeleted)}--</tspan>`;
        locParts += `<tspan class="val-text">)</tspan>`;
      }
      linesSvg.push(`<text x="0" y="${currentY}">${locParts}</text>`);
    }
  }

  const cardHeight = Math.max(380, currentY + 90);
  const avatarCenterY = Math.round(cardHeight / 2) - 20;

  const svg = `<svg width="840" height="${cardHeight}" viewBox="0 0 840 ${cardHeight}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cardBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bgGradientStart}" />
      <stop offset="100%" stop-color="${bgGradientEnd}" />
    </linearGradient>

    <!-- Halftone / Matrix filter for the avatar -->
    <filter id="halftoneMatrix" x="0%" y="0%" width="100%" height="100%">
      <feColorMatrix type="matrix" values="
        0.33 0.33 0.33 0 0
        0.33 0.33 0.33 0 0
        0.33 0.33 0.33 0 0
        0    0    0    1 0" />
      <feComponentTransfer>
        <feFuncR type="linear" slope="1.4" intercept="-0.15" />
        <feFuncG type="linear" slope="1.4" intercept="-0.15" />
        <feFuncB type="linear" slope="1.4" intercept="-0.15" />
      </feComponentTransfer>
    </filter>

    <pattern id="dotGrid" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="#000000" opacity="0.45"/>
    </pattern>

    <clipPath id="avatarCircle">
      <circle cx="140" cy="${avatarCenterY}" r="88" />
    </clipPath>

    <style>
      .mono {
        font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
      }
      .label-cyan { fill: ${accentColor}; font-weight: 600; }
      .label-dots { fill: ${dotColor}; }
      .val-text { fill: ${textColor}; font-weight: 500; }
      .val-white { fill: #f0f6fc; font-weight: 600; }
      .val-green { fill: ${greenColor}; font-weight: 600; }
      .val-red { fill: ${redColor}; font-weight: 600; }
      .val-handle { fill: ${handleColor}; font-weight: 700; }
      .divider-line { fill: ${dotColor}; }
    </style>
  </defs>

  <!-- Outer Card Container -->
  <rect x="2" y="2" width="836" height="${cardHeight - 4}" rx="16" fill="url(#cardBg)" stroke="${borderColor}" stroke-width="1.5" />

  <!-- Avatar Outer Ring -->
  <circle cx="140" cy="${avatarCenterY}" r="92" fill="none" stroke="${accentColor}" stroke-width="2.5" stroke-opacity="0.85" />
  
  <!-- Avatar Image with Halftone Effect -->
  <g clip-path="url(#avatarCircle)">
    ${embeddedAvatar ? `<image href="${embeddedAvatar}" x="52" y="${avatarCenterY - 88}" width="176" height="176" preserveAspectRatio="xMidYMid slice" filter="url(#halftoneMatrix)" />` : ''}
    <rect x="52" y="${avatarCenterY - 88}" width="176" height="176" fill="url(#dotGrid)" />
  </g>

  <!-- Handle Underneath Avatar -->
  ${username ? `<text x="140" y="${avatarCenterY + 126}" text-anchor="middle" class="mono val-handle" font-size="18" letter-spacing="1">@${escapeXml(username)}</text>` : ''}

  <!-- Neofetch Right Column Content -->
  <g transform="translate(290, 48)" class="mono" font-size="13">
    ${linesSvg.join('\n')}
  </g>
</svg>`;

  return new NextResponse(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
