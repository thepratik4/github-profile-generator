import { NextResponse } from 'next/server';

const REPO_OWNER = 'thepratik4';
const REPO_NAME = 'github-profile-generator';
const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;

// In-memory fallback cache in case of rate limiting
let cachedStats: {
  stars: number;
  forks: number;
  openIssues: number;
  timestamp: number;
} = {
  stars: 0,
  forks: 0,
  openIssues: 0,
  timestamp: 0,
};

function formatCompactNumber(num: number): string {
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'k';
  }
  return num.toString();
}

export async function GET() {
  try {
    const headers: Record<string, string> = {
      'User-Agent': 'GitProfile-App-Stats',
      Accept: 'application/vnd.github.v3+json',
    };

    // If GitHub token is configured in env, use it for higher rate limits
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`, {
      headers,
      next: { revalidate: 60 }, // Cache on edge/server for 60 seconds
    });

    if (res.ok) {
      const data = await res.json();
      const stars = typeof data.stargazers_count === 'number' ? data.stargazers_count : cachedStats.stars;
      const forks = typeof data.forks_count === 'number' ? data.forks_count : cachedStats.forks;
      const openIssues = typeof data.open_issues_count === 'number' ? data.open_issues_count : cachedStats.openIssues;

      cachedStats = {
        stars,
        forks,
        openIssues,
        timestamp: Date.now(),
      };

      return NextResponse.json({
        stars,
        forks,
        openIssues,
        formattedStars: formatCompactNumber(stars),
        formattedForks: formatCompactNumber(forks),
        repoUrl: REPO_URL,
        fullName: `${REPO_OWNER}/${REPO_NAME}`,
      }, {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      });
    }

    // If rate limited or error, return cached stats if available
    console.warn(`GitHub API returned status ${res.status}, returning cached stats`);
    return NextResponse.json({
      stars: cachedStats.stars,
      forks: cachedStats.forks,
      openIssues: cachedStats.openIssues,
      formattedStars: formatCompactNumber(cachedStats.stars),
      formattedForks: formatCompactNumber(cachedStats.forks),
      repoUrl: REPO_URL,
      fullName: `${REPO_OWNER}/${REPO_NAME}`,
      cached: true,
    });
  } catch (error) {
    console.error('Failed to fetch GitHub repository stats:', error);
    return NextResponse.json({
      stars: cachedStats.stars,
      forks: cachedStats.forks,
      openIssues: cachedStats.openIssues,
      formattedStars: formatCompactNumber(cachedStats.stars),
      formattedForks: formatCompactNumber(cachedStats.forks),
      repoUrl: REPO_URL,
      fullName: `${REPO_OWNER}/${REPO_NAME}`,
      error: true,
    });
  }
}
