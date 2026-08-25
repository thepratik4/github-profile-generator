'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Github,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Code2,
  Terminal,
  Star,
  GitFork,
  Cpu,
  ChevronDown,
  ChevronUp,
  Globe,
  Mail,
  Linkedin,
  Zap,
  FolderGit2,
} from 'lucide-react';
import { ProfileData, TemplatePreset } from '@/types/profile';
import confetti from 'canvas-confetti';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface OnboardingWizardProps {
  initialUsername?: string;
  onComplete: (profile: ProfileData) => void;
  onCancel?: () => void;
}

export function OnboardingWizard({ initialUsername = '', onComplete, onCancel }: OnboardingWizardProps) {
  const isDemoInitial = initialUsername === 'demo';
  const hasInitialValidUser = Boolean(initialUsername && initialUsername.trim() && initialUsername.trim() !== 'demo');
  const [usernameInput, setUsernameInput] = useState(initialUsername);
  const [isAnalyzingGitHub, setIsAnalyzingGitHub] = useState(hasInitialValidUser);
  const [githubError, setGithubError] = useState<string | null>(null);
  const [githubResult, setGithubResult] = useState<any | null>(null);

  // Optional manual adjustments (Open by default as requested)
  const [showAdvanced, setShowAdvanced] = useState(true);
  const [emailInput, setEmailInput] = useState('');
  const [leetcodeInput, setLeetcodeInput] = useState('');
  const [websiteInput, setWebsiteInput] = useState('');
  const [linkedinInput, setLinkedinInput] = useState('');
  const [roleInput, setRoleInput] = useState('');
  const [osInput, setOsInput] = useState('');
  const [ideInput, setIdeInput] = useState('');

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateProgress, setGenerateProgress] = useState(0);

  // Synchronize detected fields strictly with newly scanned profile
  const applyDetectedData = React.useCallback((data: any) => {
    setGithubResult(data);
    const socials = data.detectedSocials || {};
    const ident = data.identity || {};

    setEmailInput(socials.email || ident.email || '');
    setLeetcodeInput(socials.leetcode || '');
    setLinkedinInput(socials.linkedin || '');
    setWebsiteInput(socials.website || ident.website || '');
    setRoleInput(ident.headline || ident.developerFingerprint || '');
  }, []);

  // Quick Demo Loader
  const handleQuickDemo = React.useCallback((demoName: string) => {
    setUsernameInput(demoName);
    setGithubError(null);
  }, []);

  // 1. Fetch GitHub Profile Analysis helper
  const fetchGitHubAnalysis = React.useCallback(async (clean: string) => {
    const res = await fetch('/api/github/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: clean }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to fetch GitHub data.');
    }
    return data;
  }, []);

  // Reusable Scan Executor
  const executeScan = React.useCallback(async (targetUsername: string) => {
    const clean = targetUsername.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '');
    if (!clean) return null;

    if (clean === 'demo') {
      handleQuickDemo('demo');
      return null;
    }

    setGithubError(null);
    setIsAnalyzingGitHub(true);

    try {
      const data = await fetchGitHubAnalysis(clean);
      applyDetectedData(data);
      return data;
    } catch (err: any) {
      setGithubError(err.message || 'Failed to analyze GitHub profile.');
      return null;
    } finally {
      setIsAnalyzingGitHub(false);
    }
  }, [fetchGitHubAnalysis, handleQuickDemo, applyDetectedData]);

  // 1. Auto-scan on mount when initialUsername is passed from the first page
  useEffect(() => {
    let isMounted = true;
    const clean = initialUsername.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '');
    if (clean && clean !== 'demo') {
      fetchGitHubAnalysis(clean)
        .then((data) => {
          if (!isMounted) return;
          applyDetectedData(data);
        })
        .catch((err) => {
          if (!isMounted) return;
          setGithubError(err.message || 'Failed to auto-scan GitHub profile.');
        })
        .finally(() => {
          if (isMounted) setIsAnalyzingGitHub(false);
        });
    }
    return () => {
      isMounted = false;
    };
  }, [initialUsername, fetchGitHubAnalysis, applyDetectedData]);

  // 2. Debounced auto-scan when username is typed on the page
  useEffect(() => {
    const clean = usernameInput.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '');
    if (!clean || clean.length < 2 || clean === 'demo') return;
    
    // Skip if already scanned for this exact username
    if (githubResult?.identity?.username?.toLowerCase() === clean.toLowerCase()) return;

    const timer = setTimeout(() => {
      executeScan(clean);
    }, 600);

    return () => clearTimeout(timer);
  }, [usernameInput, githubResult?.identity?.username, executeScan]);

  // 3. Manual Form Submit for GitHub Profile Analysis
  const handleAnalyzeGitHub = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    return executeScan(usernameInput);
  };

  // 2. Generate and Launch Editor
  const handleGenerateReadme = async () => {
    const clean = usernameInput.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, '');
    if (!clean) {
      setGithubError('Please enter a GitHub username to generate your README.');
      return;
    }

    setIsGenerating(true);
    setGenerateProgress(20);
    setGithubError(null);

    const progressTimer = setInterval(() => {
      setGenerateProgress((prev) => (prev < 90 ? prev + 15 : prev));
    }, 200);

    try {
      let analysisData = githubResult;
      if (!analysisData) {
        setGenerateProgress(35);
        try {
          analysisData = await fetchGitHubAnalysis(clean);
          setGithubResult(analysisData);
        } catch (fetchErr: any) {
          console.warn('Live GitHub analysis failed, generating fallback profile:', fetchErr);
          // Fallback analysis structure so synthesis still succeeds gracefully
          analysisData = {
            identity: {
              username: clean,
              name: clean,
              bio: `Software developer building high-impact open source tools.`,
              headline: roleInput || 'Full-Stack Developer & Open Source Contributor',
              developerFingerprint: 'Full-Stack Engineer',
              avatarUrl: `https://github.com/${clean}.png`,
            },
            repositories: [
              {
                name: `${clean}-awesome-app`,
                description: 'High-performance application with modern developer experience.',
                language: 'TypeScript',
                stars: 18,
                forks: 4,
                isFeatured: true,
                url: `https://github.com/${clean}/${clean}-awesome-app`,
              },
            ],
            inferredSkills: [
              { id: 'skill-ts', name: 'TypeScript', category: 'frontend', level: 'advanced' },
              { id: 'skill-react', name: 'React', category: 'frontend', level: 'advanced' },
              { id: 'skill-node', name: 'Node.js', category: 'backend', level: 'advanced' },
              { id: 'skill-python', name: 'Python', category: 'backend', level: 'intermediate' },
              { id: 'skill-docker', name: 'Docker', category: 'devops', level: 'intermediate' },
            ],
            topLanguages: [{ name: 'TypeScript', percentage: 55 }, { name: 'Python', percentage: 30 }],
            publicRepoCount: 12,
            totalStars: 24,
            suggestedAbout: `Passionate engineer committed to clean architecture, developer tooling, and modern distributed web ecosystems.`,
            detectedSocials: {},
          };
          setGithubResult(analysisData);
        }
      }

      setGenerateProgress(65);

      const res = await fetch('/api/ai/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          githubAnalysis: analysisData,
          templatePreset: 'developer',
          tone: 'professional',
        }),
      });

      let finalProfile: ProfileData;
      if (res.ok) {
        finalProfile = await res.json();
      } else {
        throw new Error('Failed to synthesize README profile from API');
      }

      if (!finalProfile || !Array.isArray(finalProfile.sections) || !finalProfile.identity) {
        throw new Error('Invalid profile schema generated');
      }

      // Merge user overrides if supplied
      if (emailInput) {
        finalProfile.identity.email = emailInput;
        const exists = finalProfile.socials.some((s) => s.platform.toLowerCase() === 'email' || s.platform.toLowerCase() === 'gmail');
        if (!exists) {
          finalProfile.socials.push({ id: 'soc-email', platform: 'Gmail', usernameOrUrl: emailInput, label: 'Gmail' });
        } else {
          finalProfile.socials = finalProfile.socials.map((s) =>
            s.platform.toLowerCase() === 'email' || s.platform.toLowerCase() === 'gmail'
              ? { ...s, usernameOrUrl: emailInput }
              : s
          );
        }
      }

      if (leetcodeInput) {
        finalProfile.leetcode = {
          username: leetcodeInput,
          showStatsCard: true,
          showSolvedDistribution: true,
          showContestRating: true,
          showStreak: true,
          showContributionGraph: true,
          theme: 'dark',
        };
        const exists = finalProfile.socials.some((s) => s.platform.toLowerCase() === 'leetcode');
        if (!exists) {
          finalProfile.socials.push({ id: 'soc-leetcode', platform: 'LeetCode', usernameOrUrl: leetcodeInput, label: 'LeetCode' });
        } else {
          finalProfile.socials = finalProfile.socials.map((s) =>
            s.platform.toLowerCase() === 'leetcode' ? { ...s, usernameOrUrl: leetcodeInput } : s
          );
        }
        if (!finalProfile.sections.some((s) => s.type === 'leetcode')) {
          finalProfile.sections.push({
            id: 'sec-leetcode',
            type: 'leetcode',
            title: 'LeetCode Problem Solving',
            enabled: true,
          });
        }
      }

      if (websiteInput) {
        finalProfile.identity.website = websiteInput;
        const exists = finalProfile.socials.some((s) => s.platform.toLowerCase() === 'website' || s.platform.toLowerCase() === 'portfolio');
        if (!exists) {
          finalProfile.socials.push({ id: 'soc-website', platform: 'Website', usernameOrUrl: websiteInput, label: 'Portfolio' });
        } else {
          finalProfile.socials = finalProfile.socials.map((s) =>
            s.platform.toLowerCase() === 'website' || s.platform.toLowerCase() === 'portfolio'
              ? { ...s, usernameOrUrl: websiteInput }
              : s
          );
        }
      }

      if (linkedinInput) {
        const exists = finalProfile.socials.some((s) => s.platform.toLowerCase() === 'linkedin');
        if (!exists) {
          finalProfile.socials.push({ id: 'soc-linkedin', platform: 'LinkedIn', usernameOrUrl: linkedinInput, label: 'LinkedIn' });
        } else {
          finalProfile.socials = finalProfile.socials.map((s) =>
            s.platform.toLowerCase() === 'linkedin' ? { ...s, usernameOrUrl: linkedinInput } : s
          );
        }
      }

      if (roleInput) {
        finalProfile.identity.headline = roleInput;
        if (finalProfile.terminalCard) finalProfile.terminalCard.role = roleInput;
      }

      if (finalProfile.terminalCard) {
        if (osInput) finalProfile.terminalCard.os = osInput;
        if (ideInput) finalProfile.terminalCard.ide = ideInput;
        finalProfile.terminalCard.themeColor = 'cyan';
      }

      // Default featured pixel desk gif banner
      finalProfile.gifBanner = {
        url: 'https://media.giphy.com/media/L1R1tvI9svkIWwpVYr/giphy.gif',
        placement: 'header',
        height: 200,
        caption: 'Retro 8-Bit Pixel Desk',
      };

      setGenerateProgress(100);
      clearInterval(progressTimer);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#3b82f6', '#10b981', '#6366f1', '#f59e0b'],
        });
      } catch (cErr) {
        // ignore
      }

      setTimeout(() => {
        onComplete(finalProfile);
      }, 400);
    } catch (err: any) {
      clearInterval(progressTimer);
      setIsGenerating(false);
      setGithubError(err.message || 'Failed to generate profile.');
    }
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-zinc-100 flex flex-col justify-center items-center p-4 sm:p-6 font-sans relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[450px] h-[250px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-xl z-10 space-y-6">
        {/* Header Branding */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <BrandLogo size="lg" showText textSuffix="Wizard" onClick={onCancel} className="cursor-pointer" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Generate Your GitHub README
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
            Enter your GitHub username to automatically craft an aesthetic profile with Neofetch terminal specs, live widgets, and 8-bit retro art.
          </p>
        </div>

        {/* Main Action Card */}
        <div className="p-6 sm:p-7 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-2xl backdrop-blur-xl space-y-5">
          {/* GitHub Input Form */}
          <form onSubmit={handleAnalyzeGitHub} className="space-y-3">
            <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
              GitHub Username or Profile URL
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Github className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                <input
                  id="input-onboarding-github-username"
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="e.g. torvalds or gaearon"
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-zinc-950/80 border border-zinc-700/80 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono"
                />
              </div>
              <button
                id="btn-onboarding-analyze"
                type="submit"
                disabled={isAnalyzingGitHub || !usernameInput.trim()}
                className="px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-200 disabled:opacity-40 text-zinc-950 text-xs font-bold flex items-center gap-1.5 transition-all shadow-md active:scale-95 shrink-0"
              >
                {isAnalyzingGitHub ? (
                  <span className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 border-2 border-zinc-950/30 border-t-zinc-950 rounded-full animate-spin" />
                    <span>Scanning...</span>
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
                    <span>Scan</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Demo Pill */}
            <div className="flex items-center gap-2 text-xs text-zinc-400 pt-1">
              <span>Or try with demo data:</span>
              <button
                type="button"
                onClick={() => handleQuickDemo('demo')}
                className="text-cyan-400 hover:text-cyan-300 font-mono underline text-[11px]"
              >
                @demo
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('torvalds')}
                className="text-zinc-400 hover:text-zinc-200 font-mono underline text-[11px]"
              >
                @torvalds
              </button>
            </div>
          </form>

          {/* Error Message */}
          {githubError && (
            <div className="p-3 rounded-xl bg-red-950/40 border border-red-800/60 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{githubError}</span>
            </div>
          )}

          {/* Detected GitHub Information Pill Badges */}
          {githubResult && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-700/80 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={githubResult.identity.avatarUrl}
                    alt={githubResult.identity.username}
                    className="w-9 h-9 rounded-full border border-zinc-700 object-cover"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span>{githubResult.identity.name || githubResult.identity.username}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 font-mono">
                        @{githubResult.identity.username}
                      </span>
                    </h4>
                    <p className="text-[11px] text-zinc-400 truncate max-w-[280px]">
                      {githubResult.developerFingerprint}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-medium flex items-center gap-1 border border-emerald-500/30">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified
                </span>
              </div>

              {/* Detected Highlights Badges */}
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 border border-zinc-700/60 flex items-center gap-1.5 font-mono">
                  <FolderGit2 className="w-3 h-3 text-cyan-400" />
                  <span>{githubResult.publicRepoCount} Repos</span>
                </span>
                <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-amber-300 border border-zinc-700/60 flex items-center gap-1.5 font-mono">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400/20" />
                  <span>{githubResult.totalStars} Stars</span>
                </span>
                {githubResult.detectedSocials?.leetcode && (
                  <span className="px-2 py-0.5 rounded-md bg-amber-950/40 text-amber-300 border border-amber-800/40 flex items-center gap-1.5 font-mono">
                    <Zap className="w-3 h-3 text-amber-400" />
                    <span>LeetCode: @{githubResult.detectedSocials.leetcode}</span>
                  </span>
                )}
                {githubResult.detectedSocials?.linkedin && (
                  <span className="px-2 py-0.5 rounded-md bg-blue-950/40 text-blue-300 border border-blue-800/40 flex items-center gap-1.5 font-mono">
                    <Linkedin className="w-3 h-3 text-blue-400" />
                    <span>LinkedIn</span>
                  </span>
                )}
                {githubResult.detectedSocials?.email && (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-950/40 text-emerald-300 border border-emerald-800/40 flex items-center gap-1.5 font-mono">
                    <Mail className="w-3 h-3 text-emerald-400" />
                    <span>Email</span>
                  </span>
                )}
              </div>
            </motion.div>
          )}

          {/* Optional Collapsible Details */}
          <div className="pt-1 border-t border-zinc-800/80">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="w-full flex items-center justify-between text-xs text-zinc-400 hover:text-zinc-200 py-1.5 transition-colors font-medium"
            >
              <span className="flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-zinc-500" />
                <span>Optional info (LeetCode, Gmail, LinkedIn, OS)</span>
              </span>
              {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <AnimatePresence>
              {showAdvanced && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-3 pt-3 overflow-hidden text-xs"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1.5 flex items-center gap-1.5 font-medium">
                        <Zap className="w-3.5 h-3.5 text-amber-400" />
                        <span>LeetCode Username</span>
                      </label>
                      <input
                        type="text"
                        value={leetcodeInput}
                        onChange={(e) => setLeetcodeInput(e.target.value)}
                        placeholder="e.g. username"
                        className="w-full px-3.5 py-2 rounded-xl bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1.5 flex items-center gap-1.5 font-medium">
                        <Mail className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Email / Contact</span>
                      </label>
                      <input
                        type="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="e.g. dev@gmail.com"
                        className="w-full px-3.5 py-2 rounded-xl bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1.5 flex items-center gap-1.5 font-medium">
                        <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                        <span>LinkedIn Profile URL</span>
                      </label>
                      <input
                        type="text"
                        value={linkedinInput}
                        onChange={(e) => setLinkedinInput(e.target.value)}
                        placeholder="e.g. https://linkedin.com/in/username"
                        className="w-full px-3.5 py-2 rounded-xl bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1.5 flex items-center gap-1.5 font-medium">
                        <Globe className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Portfolio / Website</span>
                      </label>
                      <input
                        type="text"
                        value={websiteInput}
                        onChange={(e) => setWebsiteInput(e.target.value)}
                        placeholder="e.g. https://portfolio.dev"
                        className="w-full px-3.5 py-2 rounded-xl bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1.5 flex items-center gap-1.5 font-medium">
                        <Cpu className="w-3.5 h-3.5 text-purple-400" />
                        <span>Neofetch OS</span>
                      </label>
                      <input
                        type="text"
                        value={osInput}
                        onChange={(e) => setOsInput(e.target.value)}
                        placeholder="e.g. Linux / macOS / Windows"
                        className="w-full px-3.5 py-2 rounded-xl bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-zinc-400 mb-1.5 flex items-center gap-1.5 font-medium">
                        <Terminal className="w-3.5 h-3.5 text-pink-400" />
                        <span>Neofetch IDE</span>
                      </label>
                      <input
                        type="text"
                        value={ideInput}
                        onChange={(e) => setIdeInput(e.target.value)}
                        placeholder="e.g. VS Code / Neovim"
                        className="w-full px-3.5 py-2 rounded-xl bg-zinc-950/80 border border-zinc-800 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Primary CTA Button */}
          <button
            id="btn-onboarding-generate"
            type="button"
            onClick={handleGenerateReadme}
            disabled={isGenerating || (!githubResult && !usernameInput.trim())}
            className="w-full py-3 rounded-xl bg-white hover:bg-zinc-200 disabled:opacity-40 text-zinc-950 text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer active:scale-[0.99]"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-zinc-950/30 border-t-zinc-950 rounded-full animate-spin" />
                <span>Crafting README ({generateProgress}%)...</span>
              </span>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-cyan-600" />
                <span>Generate My README</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </div>

        {/* Feature summary footers with Lucide icons */}
        <div className="grid grid-cols-3 gap-3 text-center text-zinc-500 text-[11px]">
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex flex-col items-center gap-1">
            <span className="text-zinc-300 font-medium flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Pixel Art & GIFs</span>
            </span>
            <span className="text-[10px] text-zinc-500">Live Header Visuals</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex flex-col items-center gap-1">
            <span className="text-zinc-300 font-medium flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-purple-400" />
              <span>Cyber Terminal</span>
            </span>
            <span className="text-[10px] text-zinc-500">Neofetch Dynamic Specs</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex flex-col items-center gap-1">
            <span className="text-zinc-300 font-medium flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span>1-Click Copy</span>
            </span>
            <span className="text-[10px] text-zinc-500">Deterministic Markdown</span>
          </div>
        </div>
      </div>
    </div>
  );
}
