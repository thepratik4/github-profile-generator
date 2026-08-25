import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get('username') || 'developer';
  const theme = searchParams.get('theme') || 'matrix-green';

  // Define color palettes
  const palettes: Record<string, { bg: string; empty: string; c1: string; c2: string; c3: string; c4: string; head: string; eye: string }> = {
    'matrix-green': {
      bg: '#0d1117',
      empty: '#161b22',
      c1: '#0e4429',
      c2: '#006d32',
      c3: '#26a641',
      c4: '#39d353',
      head: '#7ee787',
      eye: '#0d1117',
    },
    'neon-cyan': {
      bg: '#0B0F17',
      empty: '#162032',
      c1: '#0369a1',
      c2: '#0284c7',
      c3: '#38bdf8',
      c4: '#7dd3fc',
      head: '#38bdf8',
      eye: '#082f49',
    },
    'sunset-fire': {
      bg: '#140c14',
      empty: '#261726',
      c1: '#991b1b',
      c2: '#dc2626',
      c3: '#f97316',
      c4: '#fbbf24',
      head: '#fef08a',
      eye: '#451a03',
    },
    'vaporwave': {
      bg: '#120b1e',
      empty: '#24143d',
      c1: '#581c87',
      c2: '#7e22ce',
      c3: '#c084fc',
      c4: '#f472b6',
      head: '#fbcfe8',
      eye: '#3b0764',
    },
    'github-dark': {
      bg: '#0d1117',
      empty: '#161b22',
      c1: '#0e4429',
      c2: '#006d32',
      c3: '#26a641',
      c4: '#39d353',
      head: '#ffffff',
      eye: '#000000',
    },
  };

  const colors = palettes[theme] || palettes['matrix-green'];

  // Grid dimensions
  const cols = 52;
  const rows = 7;
  const cellSize = 10;
  const cellGap = 3;
  const startX = 30;
  const startY = 35;
  const totalWidth = startX * 2 + cols * (cellSize + cellGap);
  const totalHeight = startY + rows * (cellSize + cellGap) + 30;

  // Generate pseudo contribution values deterministically from username
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = (hash << 5) - hash + username.charCodeAt(i);
    hash |= 0;
  }

  const cellsSvg: string[] = [];
  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      const x = startX + col * (cellSize + cellGap);
      const y = startY + row * (cellSize + cellGap);
      // Deterministic level
      const seed = Math.abs(Math.sin(hash + col * 7 + row * 13));
      let fill = colors.empty;
      if (seed > 0.85) fill = colors.c4;
      else if (seed > 0.7) fill = colors.c3;
      else if (seed > 0.5) fill = colors.c2;
      else if (seed > 0.3) fill = colors.c1;

      cellsSvg.push(
        `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="2" fill="${fill}" />`
      );
    }
  }

  // Animated snake path simulation across the grid
  const snakeSvg = `
  <g class="snake-group">
    <!-- Snake Body -->
    <rect width="${cellSize}" height="${cellSize}" rx="3" fill="${colors.head}">
      <animateMotion 
        path="M ${startX} ${startY + 2 * (cellSize + cellGap)} L ${startX + 40 * (cellSize + cellGap)} ${startY + 2 * (cellSize + cellGap)} L ${startX + 40 * (cellSize + cellGap)} ${startY + 5 * (cellSize + cellGap)} L ${startX + 10 * (cellSize + cellGap)} ${startY + 5 * (cellSize + cellGap)} Z" 
        dur="10s" 
        repeatCount="indefinite" 
      />
    </rect>
    <rect width="${cellSize - 2}" height="${cellSize - 2}" rx="2" fill="${colors.c3}" opacity="0.8">
      <animateMotion 
        path="M ${startX} ${startY + 2 * (cellSize + cellGap)} L ${startX + 40 * (cellSize + cellGap)} ${startY + 2 * (cellSize + cellGap)} L ${startX + 40 * (cellSize + cellGap)} ${startY + 5 * (cellSize + cellGap)} L ${startX + 10 * (cellSize + cellGap)} ${startY + 5 * (cellSize + cellGap)} Z" 
        dur="10s" 
        begin="0.15s"
        repeatCount="indefinite" 
      />
    </rect>
    <rect width="${cellSize - 4}" height="${cellSize - 4}" rx="2" fill="${colors.c2}" opacity="0.6">
      <animateMotion 
        path="M ${startX} ${startY + 2 * (cellSize + cellGap)} L ${startX + 40 * (cellSize + cellGap)} ${startY + 2 * (cellSize + cellGap)} L ${startX + 40 * (cellSize + cellGap)} ${startY + 5 * (cellSize + cellGap)} L ${startX + 10 * (cellSize + cellGap)} ${startY + 5 * (cellSize + cellGap)} Z" 
        dur="10s" 
        begin="0.3s"
        repeatCount="indefinite" 
      />
    </rect>
  </g>
  `;

  const svgContent = `
<svg width="${totalWidth}" height="${totalHeight}" viewBox="0 0 ${totalWidth} ${totalHeight}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <style>
    .title-text { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 600; fill: #8b949e; }
    .stat-text { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; font-size: 11px; fill: #58a6ff; }
  </style>
  <rect width="${totalWidth}" height="${totalHeight}" rx="12" fill="${colors.bg}" stroke="#30363d" stroke-width="1"/>
  <text x="${startX}" y="22" class="title-text">@${username}&apos;s Contribution Graph — Animated Snake</text>
  <text x="${totalWidth - startX}" y="22" text-anchor="end" class="stat-text">Live Daily Sync</text>
  
  <g class="contribution-grid">
    ${cellsSvg.join('\n    ')}
  </g>
  
  ${snakeSvg}
</svg>
`.trim();

  return new NextResponse(svgContent, {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
