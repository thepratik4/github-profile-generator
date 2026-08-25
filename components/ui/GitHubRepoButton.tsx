'use client';

import React, { useState, useEffect } from 'react';
import { Github, Star, GitFork, ExternalLink, Sparkles } from 'lucide-react';

interface GitHubRepoButtonProps {
  variant?: 'navbar' | 'hero' | 'minimal' | 'footer';
  className?: string;
  showForks?: boolean;
  showStars?: boolean;
}

interface RepoStats {
  stars: number;
  forks: number;
  formattedStars: string;
  formattedForks: string;
  repoUrl: string;
}

const DEFAULT_REPO_URL = 'https://github.com/thepratik4/github-profile-generator';

export function GitHubRepoButton({
  variant = 'navbar',
  className = '',
  showForks = true,
  showStars = true,
}: GitHubRepoButtonProps) {
  const [stats, setStats] = useState<RepoStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchStats() {
      try {
        const res = await fetch('/api/github-repo-stats');
        if (res.ok) {
          const data = await res.json();
          if (isMounted) {
            setStats(data);
          }
        }
      } catch (err) {
        console.warn('Failed to fetch GitHub repo stats:', err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchStats();
    return () => {
      isMounted = false;
    };
  }, []);

  const repoUrl = stats?.repoUrl || DEFAULT_REPO_URL;
  const starsDisplay = stats ? stats.formattedStars : '0';
  const forksDisplay = stats ? stats.formattedForks : '0';

  if (variant === 'hero') {
    return (
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-zinc-900/90 hover:bg-zinc-850 border border-zinc-700/80 hover:border-zinc-500 text-zinc-200 hover:text-white transition-all duration-200 shadow-lg hover:shadow-cyan-500/10 active:scale-[0.98] ${className}`}
        title="View repository on GitHub"
      >
        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 blur-sm transition duration-300 pointer-events-none" />
        
        <Github className="w-4 h-4 text-zinc-100 group-hover:scale-110 transition-transform" />
        <span className="font-semibold text-xs text-white">Star on GitHub</span>

        <div className="h-3.5 w-px bg-zinc-700 mx-0.5" />

        {showStars && (
          <span className="flex items-center gap-1 text-xs font-mono text-zinc-300 group-hover:text-amber-300 transition-colors">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/80 group-hover:rotate-12 transition-transform" />
            <span>{isLoading ? '...' : starsDisplay}</span>
          </span>
        )}

        {showForks && (
          <span className="flex items-center gap-1 text-xs font-mono text-zinc-400 group-hover:text-cyan-300 transition-colors ml-1">
            <GitFork className="w-3.5 h-3.5 text-cyan-400" />
            <span>{isLoading ? '...' : forksDisplay}</span>
          </span>
        )}

        <ExternalLink className="w-3 h-3 text-zinc-500 group-hover:text-zinc-300 ml-0.5 opacity-60 group-hover:opacity-100 transition-opacity" />
      </a>
    );
  }

  if (variant === 'minimal') {
    return (
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-300 hover:text-white transition-all ${className}`}
        title="Open GitHub Repository"
      >
        <Github className="w-3.5 h-3.5" />
        {showStars && (
          <span className="flex items-center gap-0.5 text-amber-400 font-mono text-[11px]">
            <Star className="w-3 h-3 fill-amber-400" />
            {starsDisplay}
          </span>
        )}
      </a>
    );
  }

  if (variant === 'footer') {
    return (
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-300 hover:text-white transition-all ${className}`}
      >
        <Github className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
        <span className="font-medium">GitHub Repository</span>
        <div className="flex items-center gap-2 pl-1 border-l border-zinc-800">
          <span className="flex items-center gap-1 text-[11px] font-mono text-amber-400/90">
            <Star className="w-3 h-3 fill-amber-400" />
            {starsDisplay}
          </span>
          <span className="flex items-center gap-1 text-[11px] font-mono text-zinc-400">
            <GitFork className="w-3 h-3 text-zinc-400" />
            {forksDisplay}
          </span>
        </div>
      </a>
    );
  }

  // Default: Navbar variant (high polish, sleek pill with star & fork live counts)
  return (
    <a
      href={repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 text-xs font-medium text-zinc-300 hover:text-white transition-all duration-150 shadow-sm active:scale-95 ${className}`}
      title="Star thepratik4/github-profile-generator on GitHub"
    >
      <div className="flex items-center gap-1.5">
        <Github className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
        <span className="hidden sm:inline font-semibold">GitHub</span>
      </div>

      <div className="flex items-center gap-2 pl-2 border-l border-zinc-800/80">
        {showStars && (
          <span
            className="flex items-center gap-1 text-[11px] font-mono text-zinc-400 group-hover:text-amber-300 transition-colors"
            title={`${stats?.stars ?? 0} stargazers on GitHub`}
          >
            <Star className="w-3 h-3 text-amber-400 fill-amber-400/80 group-hover:rotate-12 transition-transform" />
            <span>{isLoading ? '0' : starsDisplay}</span>
          </span>
        )}

        {showForks && (
          <span
            className="hidden md:flex items-center gap-1 text-[11px] font-mono text-zinc-400 group-hover:text-cyan-300 transition-colors"
            title={`${stats?.forks ?? 0} forks on GitHub`}
          >
            <GitFork className="w-3 h-3 text-cyan-400" />
            <span>{isLoading ? '0' : forksDisplay}</span>
          </span>
        )}
      </div>
    </a>
  );
}
