'use client';

import React, { useState } from 'react';
import {
  X,
  Github,
  Check,
  Copy,
  ExternalLink,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  FileCode,
  CheckCircle2,
  HelpCircle,
  Gamepad2,
  Terminal,
} from 'lucide-react';
import { ProfileData } from '@/types/profile';
import { generateMarkdown } from '@/lib/markdown-generator';
import confetti from 'canvas-confetti';

interface GitHubPublishModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileData;
}

export function GitHubPublishModal({ isOpen, onClose, profile }: GitHubPublishModalProps) {
  const [activeTab, setActiveTab] = useState<'pure_readme' | 'arcade_workflow' | 'cli'>('pure_readme');
  const [copiedReadme, setCopiedReadme] = useState(false);
  const [copiedWorkflow, setCopiedWorkflow] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);

  if (!isOpen) return null;

  const username = profile.identity.username || 'username';
  const repoName = `${username}/${username}`;
  const newRepoUrl = `https://github.com/new`;
  const existingRepoUrl = `https://github.com/${username}/${username}`;
  const editReadmeUrl = `https://github.com/${username}/${username}/edit/main/README.md`;
  const markdown = generateMarkdown(profile);

  const arcadeWorkflowYml = `name: Generate GitHub Contribution Arcade

on:
  schedule: # Run automatically every 12 hours
    - cron: "0 */12 * * *"
  workflow_dispatch: # Allows manual trigger from GitHub Actions tab
  push:
    branches:
      - main

jobs:
  generate:
    permissions:
      contents: write
    runs-on: ubuntu-latest
    timeout-minutes: 5

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Generate contribution snake animation SVG
        uses: Platane/snk/svg-only@v3
        with:
          github_user_name: \${{ github.repository_owner }}
          outputs: |
            dist/github-contribution-grid-snake.svg
            dist/github-contribution-grid-snake-dark.svg?palette=github-dark

      - name: Deploy animated SVG to output branch
        uses: crazy-max/ghaction-github-pages@v3.1.0
        with:
          target_branch: output
          build_dir: dist
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
`;

  const cliCommands = `# Step 1: Clone or initialize your special profile repository:
git clone https://github.com/${username}/${username}.git
cd ${username}

# Step 2: Overwrite README.md with your generated Markdown
# (Paste the copied README.md text into README.md)

# Step 3: Commit and push to GitHub
git add README.md
git commit -m "docs: polish GitHub profile README"
git push origin main`;

  const handleCopyReadme = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopiedReadme(true);
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      } catch (e) {}
      setTimeout(() => setCopiedReadme(false), 2500);
    } catch (e) {}
  };

  const handleCopyWorkflow = async () => {
    try {
      await navigator.clipboard.writeText(arcadeWorkflowYml);
      setCopiedWorkflow(true);
      setTimeout(() => setCopiedWorkflow(false), 2500);
    } catch (e) {}
  };

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCommands);
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 2500);
    } catch (e) {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-3xl flex flex-col rounded-2xl bg-[#0b0f19] border border-zinc-800 shadow-2xl overflow-hidden text-zinc-100 max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                Step-by-Step GitHub Setup Guide
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/30">
                  Ready to Deploy
                </span>
              </h3>
              <p className="text-xs text-zinc-400">
                Target Profile Repository: <code className="text-blue-400 font-mono font-semibold">{repoName}</code>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center border-b border-zinc-800 bg-zinc-950 px-6 pt-3 gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('pure_readme')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all border-b-2 ${
              activeTab === 'pure_readme'
                ? 'border-blue-500 text-blue-400 bg-zinc-900/60'
                : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>1. Instant Paste (README.md)</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-mono">Zero CI</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('arcade_workflow')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all border-b-2 ${
              activeTab === 'arcade_workflow'
                ? 'border-emerald-500 text-emerald-400 bg-zinc-900/60'
                : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30'
            }`}
          >
            <Gamepad2 className="w-4 h-4 text-emerald-400" />
            <span>2. Optional Arcade Animation (arcade.yml)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('cli')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-all border-b-2 ${
              activeTab === 'cli'
                ? 'border-purple-500 text-purple-400 bg-zinc-900/60'
                : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30'
            }`}
          >
            <Terminal className="w-4 h-4 text-purple-400" />
            <span>3. Git CLI Method</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {activeTab === 'pure_readme' && (
            <div className="space-y-6">
              {/* Highlight callout */}
              <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-800/40 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-semibold text-blue-300 text-sm">How GitHub Profile README Works</h4>
                  <p className="text-zinc-300 leading-relaxed text-xs">
                    GitHub has a special feature: when you create a <strong>public repository</strong> with the <strong>exact same name as your username</strong> (<code className="text-blue-200 bg-blue-900/40 px-1.5 py-0.5 rounded font-mono">{repoName}</code>), whatever you put in its <code className="text-zinc-200 bg-zinc-800 px-1 py-0.5 rounded font-mono">README.md</code> is automatically rendered at the very top of your GitHub public profile!
                  </p>
                </div>
              </div>

              {/* Step by step cards */}
              <div className="space-y-3">
                <h4 className="font-bold text-white text-sm">Follow these 3 simple steps:</h4>

                {/* Step 1 */}
                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-white text-sm">
                      <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">1</span>
                      <span>Create your special repository on GitHub</span>
                    </div>
                    <a
                      href={newRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-all shadow"
                    >
                      <span>Open github.com/new</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <ul className="list-disc pl-8 space-y-1 text-zinc-300 text-xs">
                    <li>Set <strong>Repository name</strong> to: <code className="font-mono text-emerald-400 bg-zinc-950 px-1.5 py-0.5 rounded font-bold">{username}</code></li>
                    <li>Set visibility to: <strong className="text-white">Public</strong></li>
                    <li>Check the box: <strong className="text-white">&ldquo;Add a README file&rdquo;</strong></li>
                    <li>Click <strong className="text-white">&ldquo;Create repository&rdquo;</strong>.</li>
                  </ul>
                </div>

                {/* Step 2 */}
                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-white text-sm">
                      <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">2</span>
                      <span>Copy your generated README markdown</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyReadme}
                      className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-all shadow"
                    >
                      {copiedReadme ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedReadme ? 'Copied to Clipboard!' : 'Copy README.md'}</span>
                    </button>
                  </div>
                  <p className="text-zinc-400 pl-8 text-xs">
                    Your generated markdown contains all your tech badges, working live stats, verified bio, and connect links.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 hover:border-zinc-700 transition-colors space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-white text-sm">
                      <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">3</span>
                      <span>Paste &amp; Commit changes on GitHub</span>
                    </div>
                    <a
                      href={existingRepoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs flex items-center gap-1.5 transition-all"
                    >
                      <span>Go to your Repo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <ul className="list-disc pl-8 space-y-1 text-zinc-300 text-xs">
                    <li>In your repository, open <code className="bg-zinc-950 px-1 py-0.5 rounded text-zinc-200">README.md</code> and click the <strong>✏️ Edit (pencil)</strong> button.</li>
                    <li>Select everything and paste your copied text.</li>
                    <li>Click the green <strong className="text-emerald-400">&ldquo;Commit changes...&rdquo;</strong> button.</li>
                    <li>🎉 Visit <a href={`https://github.com/${username}`} target="_blank" rel="noreferrer" className="text-blue-400 underline font-semibold">github.com/{username}</a> — your profile is now live!</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'arcade_workflow' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-emerald-300 text-sm flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4 text-emerald-400" />
                    Contribution Arcade Animation (.github/workflows/arcade.yml)
                  </h4>
                  <button
                    type="button"
                    onClick={handleCopyWorkflow}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-all shadow"
                  >
                    {copiedWorkflow ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedWorkflow ? 'Copied arcade.yml!' : 'Copy arcade.yml'}</span>
                  </button>
                </div>
                <p className="text-zinc-300 leading-relaxed text-xs">
                  <strong>Why is a workflow needed?</strong> GitHub profile READMEs cannot execute JavaScript directly in the browser. To render the snake eating your real contribution tiles, GitHub Actions runs a daily background task to compile the SVG and save it to an <code className="text-emerald-300 font-mono">output</code> branch in your repo.
                </p>
              </div>

              {/* Steps for arcade workflow */}
              <div className="space-y-3">
                <h4 className="font-bold text-white text-sm">How to enable Arcade Snake in 60 seconds:</h4>

                <div className="space-y-2.5 pl-2 text-zinc-300 text-xs">
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5">1</span>
                    <div>
                      In your <code className="text-blue-300 bg-zinc-900 px-1 py-0.5 rounded">{repoName}</code> repository, click <strong>Add file ▾</strong> &gt; <strong>Create new file</strong>.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5">2</span>
                    <div>
                      Type the exact file path: <code className="text-emerald-400 bg-zinc-950 font-mono px-1.5 py-0.5 rounded font-bold">.github/workflows/arcade.yml</code>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5">3</span>
                    <div>
                      Paste the <code className="text-zinc-200">arcade.yml</code> code below and click <strong>Commit changes...</strong>.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5">4</span>
                    <div>
                      <strong>Enable Write Permissions:</strong> Go to repo <strong>Settings</strong> &gt; <strong>Actions</strong> &gt; <strong>General</strong> &gt; Under <strong>Workflow permissions</strong>, select <strong>&ldquo;Read and write permissions&rdquo;</strong> &gt; Click <strong>Save</strong>.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5">5</span>
                    <div>
                      Go to the <strong>Actions</strong> tab on your repo &gt; Click <strong>Generate GitHub Contribution Arcade</strong> &gt; Click <strong>Run workflow ▾</strong>. That&apos;s it!
                    </div>
                  </div>
                </div>
              </div>

              {/* Workflow Code */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="font-mono text-emerald-400 font-semibold">.github/workflows/arcade.yml</span>
                </div>
                <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-300 font-mono text-[11px] overflow-x-auto leading-relaxed border border-zinc-800 max-h-56">
                  {arcadeWorkflowYml}
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'cli' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-800/40 text-xs text-zinc-300 space-y-1">
                <h4 className="font-bold text-purple-300 text-sm flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-purple-400" />
                  Terminal Git Commands
                </h4>
                <p className="text-zinc-400 text-xs">
                  Prefer pushing from your local terminal? Use these standard git commands:
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-zinc-300 text-xs">Terminal Commands:</span>
                  <button
                    type="button"
                    onClick={handleCopyCli}
                    className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 font-semibold"
                  >
                    {copiedCli ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCli ? 'Copied Commands' : 'Copy Commands'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-zinc-950 font-mono text-[11px] text-zinc-300 overflow-x-auto border border-zinc-800 leading-relaxed">
                  {cliCommands}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-zinc-800 bg-zinc-900/70">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold transition-colors"
          >
            Close Guide
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyReadme}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all"
            >
              {copiedReadme ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedReadme ? 'Copied README.md!' : 'Copy README.md'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
