'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Sparkles,
  Copy,
  Download,
  Upload,
  Undo2,
  Redo2,
  FileCode,
  Github,
  Award,
  Layers,
  Eye,
  Settings,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Check,
  Search,
  Sliders,
  Shield,
  Palette,
  Wand2,
  Terminal,
  RefreshCw,
  Code2,
  ExternalLink,
  ChevronDown,
  Lock,
  GripVertical,
  Activity,
  Zap,
  BookOpen,
  Mail,
  Flame,
  Globe,
  Share2,
  Image as ImageIcon,
  Star,
} from 'lucide-react';
import {
  ProfileData,
  ProfileSection,
  TemplatePreset,
  SectionType,
  SkillItem,
  RepositoryItem,
  ResearchItem,
  LeetCodeConfig,
  SocialLink,
  TerminalCardConfig,
} from '@/types/profile';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { GitHubRepoButton } from '@/components/ui/GitHubRepoButton';
import { generateMarkdown } from '@/lib/markdown-generator';
import { TEMPLATE_DEFINITIONS, applyTemplateToProfile } from '@/lib/templates';
import { SKILLS_CATALOG, searchSkills } from '@/lib/skills-catalog';
import { evaluateProfileHealth } from '@/lib/profile-health';
import { normalizeProfileData } from '@/lib/initial-data';
import { ReadmePreview } from '@/components/preview/ReadmePreview';
import { HealthScoreModal } from '@/components/builder/HealthScoreModal';
import { GitHubPublishModal } from '@/components/builder/GitHubPublishModal';
import { PrivacyModal } from '@/components/builder/PrivacyModal';
import { GifGalleryModal } from '@/components/builder/GifGalleryModal';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { Badge } from '@/components/ui/Badge';

interface ProfileBuilderProps {
  initialProfile: ProfileData;
  onReset: () => void;
}

export function ProfileBuilder({ initialProfile, onReset }: ProfileBuilderProps) {
  const [profile, setProfile] = useState<ProfileData>(() => normalizeProfileData(initialProfile));

  // History for Undo/Redo
  const [history, setHistory] = useState<ProfileData[]>(() => [normalizeProfileData(initialProfile)]);
  const [historyIndex, setHistoryIndex] = useState(0);

  // Active section in editor
  const [activeSectionId, setActiveSectionId] = useState<string>('header');

  // Right panel tab
  const [rightPanelTab, setRightPanelTab] = useState<'section_edit' | 'theme' | 'skills' | 'stats'>('section_edit');

  // Drag and Drop state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  // Modals state
  const [isHealthModalOpen, setIsHealthModalOpen] = useState(false);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isGifModalOpen, setIsGifModalOpen] = useState(false);

  // AI Regeneration state
  const [isRegeneratingSection, setIsRegeneratingSection] = useState(false);
  const [regenerationTone, setRegenerationTone] = useState<'professional' | 'technical' | 'recruiter' | 'friendly' | 'opensource' | 'concise'>('professional');

  // Skills search
  const [skillSearchQuery, setSkillSearchQuery] = useState('');
  const [skillCategoryFilter, setSkillCategoryFilter] = useState('all');

  // Copy status
  const [copied, setCopied] = useState(false);

  // Update profile with history push
  const updateProfile = useCallback(
    (updater: (prev: ProfileData) => ProfileData) => {
      setProfile((prev) => {
        const next = updater(prev);
        // Save to history
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(next);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);

        // Autosave locally
        try {
          localStorage.setItem('gitprofile_autosave', JSON.stringify(next));
        } catch (e) {}

        return next;
      });
    },
    [history, historyIndex]
  );

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setProfile(history[newIndex]);
    }
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setProfile(history[newIndex]);
    }
  }, [history, historyIndex]);

  const handleExportJson = useCallback(() => {
    const jsonStr = JSON.stringify(profile, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.identity.username || 'gitprofile'}-config.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [profile]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        handleExportJson();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleUndo, handleRedo, handleExportJson]);

  const healthReport = evaluateProfileHealth(profile);

  // Actions
  const handleCopyReadme = async () => {
    const md = generateMarkdown(profile);
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy README:', err);
    }
  };

  const handleDownloadReadme = () => {
    const md = generateMarkdown(profile);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.identity && parsed.sections) {
          updateProfile(() => parsed);
        }
      } catch (err) {
        console.error('Invalid profile JSON:', err);
      }
    };
    reader.readAsText(file);
  };

  // Section Management
  const handleToggleSection = (sectionId: string) => {
    updateProfile((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === sectionId ? { ...s, enabled: !s.enabled } : s)),
    }));
  };

  const handleMoveSection = (index: number, direction: 'up' | 'down') => {
    updateProfile((prev) => {
      const sections = [...prev.sections];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= sections.length) return prev;
      const temp = sections[index];
      sections[index] = sections[targetIndex];
      sections[targetIndex] = temp;
      return { ...prev, sections };
    });
  };

  // Drag and Drop handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    updateProfile((prev) => {
      const sections = [...prev.sections];
      const [removed] = sections.splice(draggedIndex, 1);
      sections.splice(targetIndex, 0, removed);
      return { ...prev, sections };
    });

    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleAddCustomSection = () => {
    const newSec: ProfileSection = {
      id: `custom-${Date.now()}`,
      type: 'custom_markdown',
      title: 'Custom Section',
      enabled: true,
      customContent: '### Custom Section Title\n\nAdd your custom markdown or HTML content here!',
    };
    updateProfile((prev) => ({
      ...prev,
      sections: [...prev.sections, newSec],
    }));
    setActiveSectionId(newSec.id);
    setRightPanelTab('section_edit');
  };

  const handleAddLeetCodeSection = () => {
    const existing = (profile.sections || []).find((s) => s.type === 'leetcode');
    if (existing) {
      updateProfile((prev) => ({
        ...prev,
        sections: (prev.sections || []).map((s) => (s.id === existing.id ? { ...s, enabled: true } : s)),
      }));
      setActiveSectionId(existing.id);
    } else {
      const newSec: ProfileSection = {
        id: `leetcode-${Date.now()}`,
        type: 'leetcode',
        title: 'LeetCode & Problem Solving',
        enabled: true,
      };
      updateProfile((prev) => ({
        ...prev,
        leetcode: prev.leetcode || {
          username: prev.identity?.username || 'developer',
          showStatsCard: true,
          showSolvedDistribution: true,
          showContestRating: true,
          showStreak: true,
          showContributionGraph: true,
          theme: 'dark',
        },
        sections: [...(prev.sections || []), newSec],
      }));
      setActiveSectionId(newSec.id);
    }
    setRightPanelTab('section_edit');
  };

  const handleAddResearchSection = () => {
    const existing = (profile.sections || []).find((s) => s.type === 'research');
    if (existing) {
      updateProfile((prev) => ({
        ...prev,
        sections: (prev.sections || []).map((s) => (s.id === existing.id ? { ...s, enabled: true } : s)),
      }));
      setActiveSectionId(existing.id);
    } else {
      const newSec: ProfileSection = {
        id: `research-${Date.now()}`,
        type: 'research',
        title: 'Research & Publications',
        enabled: true,
      };
      updateProfile((prev) => ({
        ...prev,
        research: prev.research || [
          {
            id: `res-${Date.now()}`,
            title: 'Low-Latency Asynchronous Telemetry in Distributed Systems',
            venueOrJournal: 'ACM Computing Surveys',
            year: '2024',
            authors: [prev.identity?.name || prev.identity?.username || 'Author'],
            paperUrl: 'https://arxiv.org',
            citations: 12,
            platform: 'arxiv',
          },
        ],
        sections: [...(prev.sections || []), newSec],
      }));
      setActiveSectionId(newSec.id);
    }
    setRightPanelTab('section_edit');
  };

  const handleAddTerminalCardSection = () => {
    const existing = (profile.sections || []).find((s) => s.type === 'terminal_card');
    if (existing) {
      updateProfile((prev) => ({
        ...prev,
        sections: (prev.sections || []).map((s) => (s.id === existing.id ? { ...s, enabled: true } : s)),
      }));
      setActiveSectionId(existing.id);
    } else {
      const newSec: ProfileSection = {
        id: `terminal-card-${Date.now()}`,
        type: 'terminal_card',
        title: 'Developer Terminal System Info',
        enabled: true,
      };
      updateProfile((prev) => {
        const curSections = prev.sections || [];
        return {
          ...prev,
          terminalCard: prev.terminalCard || {
            enabled: true,
            os: '',
            uptime: '',
            host: prev.identity?.company || '',
            role: prev.identity?.headline || prev.identity?.developerFingerprint || '',
            ide: '',
            programmingLanguages: (prev.skills || []).slice(0, 4).map((s) => s?.name || '').filter(Boolean).join(', '),
            frameworks:
              (prev.skills || [])
                .filter((s) => s && (s.category === 'frontend' || s.category === 'backend'))
                .slice(0, 3)
                .map((s) => s?.name || '')
                .filter(Boolean)
                .join(', '),
            spokenLanguages: '',
            repos: prev.repositories?.length || 0,
            contributedRepos: undefined,
            stars: (prev.repositories || []).reduce((acc, r) => acc + (r?.stars || 0), 0) || undefined,
            commits: undefined,
            followers: undefined,
            linesOfCode: undefined,
            linesAdded: undefined,
            linesDeleted: undefined,
            avatarEffect: 'photo_clean',
            themeColor: 'cyan',
          },
          sections: curSections.length > 0 ? [curSections[0], newSec, ...curSections.slice(1)] : [newSec],
        };
      });
      setActiveSectionId(newSec.id);
    }
    setRightPanelTab('section_edit');
  };

  const handleSelectGif = (url: string, title: string, placement: 'header' | 'about' | 'footer') => {
    updateProfile((prev) => ({
      ...prev,
      gifBanner: {
        url,
        title,
        placement,
      },
    }));
  };

  const handleDeleteSection = (sectionId: string) => {
    updateProfile((prev) => ({
      ...prev,
      sections: prev.sections.filter((s) => s.id !== sectionId),
    }));
  };

  const handleRegenerateSectionWithAi = async (section: ProfileSection) => {
    setIsRegeneratingSection(true);
    try {
      const res = await fetch('/api/ai/regenerate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sectionType: section.type,
          tone: regenerationTone,
          profileContext: profile,
          currentContent: section.type === 'about' ? profile.aboutText : section.customContent,
        }),
      });

      const data = await res.json();
      if (data.content) {
        if (section.type === 'about') {
          updateProfile((prev) => ({ ...prev, aboutText: data.content }));
        } else {
          updateProfile((prev) => ({
            ...prev,
            sections: prev.sections.map((s) => (s.id === section.id ? { ...s, customContent: data.content } : s)),
          }));
        }
      }
    } catch (err) {
      console.error('Section regeneration failed:', err);
    } finally {
      setIsRegeneratingSection(false);
    }
  };

  // Switch Theme Preset
  const handleSelectTemplate = (preset: TemplatePreset) => {
    updateProfile((prev) => applyTemplateToProfile(prev, preset));
  };

  // Active section object
  const sections = Array.isArray(profile?.sections) && profile.sections.length > 0 ? profile.sections : [];
  const activeSection = sections.find((s) => s?.id === activeSectionId) || sections[0] || {
    id: 'sec-header',
    type: 'header',
    title: 'Header & Intro',
    enabled: true,
  };

  // Filter skills
  const availableSkills = searchSkills(skillSearchQuery, skillCategoryFilter);
  const activeSkillIds = new Set(
    (profile.skills || [])
      .map((s) => s?.id || (s?.name ? s.name.toLowerCase().replace(/\s+/g, '-') : ''))
      .filter(Boolean)
  );

  return (
    <div id="profile-builder-root" className="flex flex-col h-screen bg-[#090D16] text-zinc-100 overflow-hidden font-sans">
      {/* 1. TOP NAVIGATION & ACTION BAR */}
      <header className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800 bg-[#0B0F19]/95 backdrop-blur-md shrink-0 z-20">
        {/* Left branding & profile name */}
        <div className="flex items-center gap-3">
          <BrandLogo
            size="sm"
            showText
            textSuffix="Studio"
            onClick={onReset}
            className="cursor-pointer hover:opacity-90 transition-opacity"
          />

          <span className="text-zinc-700 hidden sm:inline">/</span>

          <span className="text-xs font-mono text-zinc-300 truncate max-w-[140px] sm:max-w-xs">
            @{profile.identity.username || 'user'}
          </span>

          {/* Health Score Pill */}
          <button
            id="btn-open-health-score"
            type="button"
            onClick={() => setIsHealthModalOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border border-zinc-800 bg-zinc-900/90 hover:bg-zinc-800 transition-colors shadow-sm"
          >
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-bold text-white">{healthReport.overallScore}</span>
            <span className="text-zinc-500 text-[10px]">/ 100</span>
          </button>
        </div>

        {/* Center shortcuts */}
        <div className="hidden lg:flex items-center gap-1">
          <button
            type="button"
            onClick={handleUndo}
            disabled={historyIndex <= 0}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 disabled:opacity-30 transition-colors"
            title="Undo (Ctrl/Cmd+Z)"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={historyIndex >= history.length - 1}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 disabled:opacity-30 transition-colors"
            title="Redo (Ctrl/Cmd+Shift+Z)"
          >
            <Redo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsCommandPaletteOpen(true)}
            className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-800 text-xs flex items-center gap-1.5 transition-colors"
          >
            <Search className="w-3 h-3 text-zinc-500" />
            <span>Search</span>
            <kbd className="text-[10px] px-1 rounded bg-zinc-800 text-zinc-400 font-mono">⌘K</kbd>
          </button>
        </div>

        {/* Right action buttons */}
        <div className="flex items-center gap-2">
          {/* GitHub Repo Button with live Stars/Forks */}
          <GitHubRepoButton variant="navbar" className="hidden xl:flex" />

          {/* Export JSON */}
          <button
            id="btn-export-config-json"
            type="button"
            onClick={handleExportJson}
            className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors hidden md:flex items-center gap-1 text-xs font-medium"
            title="Export profile-config.json"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          {/* Copy README */}
          <button
            id="btn-copy-readme-actionbar"
            type="button"
            onClick={handleCopyReadme}
            className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-xs font-medium flex items-center gap-1.5 transition-colors shadow-sm"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>

          {/* Download README.md */}
          <button
            id="btn-download-readme-md"
            type="button"
            onClick={handleDownloadReadme}
            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium flex items-center gap-1.5 shadow-md shadow-blue-600/20 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download</span> README
          </button>

          {/* Publish to GitHub */}
          <button
            id="btn-open-github-publish"
            type="button"
            onClick={() => setIsPublishModalOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Publish</span>
          </button>

          {/* Privacy & Settings */}
          <button
            type="button"
            onClick={() => setIsPrivacyModalOpen(true)}
            className="p-2 rounded-lg hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 transition-colors"
            title="Privacy & Data Settings"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. THREE-PANEL DESKTOP WORKSPACE */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* ================= LEFT PANEL: SECTION CONTROLS & DRAG-AND-DROP ================= */}
        <aside
          id="builder-left-sections"
          className="w-full md:w-64 lg:w-72 border-r border-zinc-800 bg-[#0B0F19] flex flex-col shrink-0 overflow-hidden"
        >
          {/* Header */}
          <div className="p-3 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/40">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-blue-400" />
              Sections ({(profile.sections || []).filter((s) => s.enabled).length})
            </span>
            <div className="flex items-center gap-1">
              <button
                id="btn-add-custom-section"
                type="button"
                onClick={handleAddCustomSection}
                className="p-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs flex items-center gap-1 px-2 transition-colors"
                title="Add Custom Section"
              >
                <Plus className="w-3 h-3" />
                <span>Custom</span>
              </button>
            </div>
          </div>

          {/* Quick Add Presets: Neofetch Card, LeetCode, Research, GIFs */}
          <div className="px-2 py-1.5 border-b border-zinc-800/80 bg-zinc-900/20 flex items-center gap-1.5 overflow-x-auto text-[11px]">
            <button
              type="button"
              onClick={handleAddTerminalCardSection}
              className="px-2 py-1 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 shrink-0 flex items-center gap-1 transition-colors"
              title="Add Neofetch Terminal System Spec Card"
            >
              <Terminal className="w-3 h-3 text-cyan-400" />
              <span>+ Terminal Card</span>
            </button>
            <button
              type="button"
              onClick={handleAddLeetCodeSection}
              className="px-2 py-1 rounded bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0 flex items-center gap-1 transition-colors"
            >
              <Zap className="w-3 h-3" />
              <span>+ LeetCode</span>
            </button>
            <button
              type="button"
              onClick={handleAddResearchSection}
              className="px-2 py-1 rounded bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0 flex items-center gap-1 transition-colors"
            >
              <BookOpen className="w-3 h-3" />
              <span>+ Research</span>
            </button>
            <button
              type="button"
              onClick={() => setIsGifModalOpen(true)}
              className="px-2 py-1 rounded bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 border border-pink-500/30 shrink-0 flex items-center gap-1 transition-colors"
              title="Open Anime & Aesthetic GIF Gallery"
            >
              <Sparkles className="w-3 h-3 text-pink-400" />
              <span>🎬 GIFs</span>
            </button>
          </div>

          {/* Draggable Section List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
            {(profile.sections || []).map((section, idx) => {
              const isActive = section.id === activeSectionId;
              const isDragging = draggedIndex === idx;
              const isDragOver = dragOverIndex === idx;

              return (
                <div
                  key={section.id}
                  draggable={true}
                  onDragStart={(e) => handleDragStart(e, idx)}
                  onDragOver={(e) => handleDragOver(e, idx)}
                  onDrop={(e) => handleDrop(e, idx)}
                  onDragEnd={handleDragEnd}
                  className={`group flex items-center justify-between p-2 rounded-xl text-xs transition-all border select-none cursor-grab active:cursor-grabbing ${
                    isDragging ? 'opacity-40 border-dashed border-blue-500 bg-blue-950/20' : ''
                  } ${isDragOver && !isDragging ? 'border-t-2 border-t-blue-400 bg-blue-950/30' : ''} ${
                    isActive
                      ? 'border-blue-500/80 bg-blue-950/20 text-white font-medium shadow-sm'
                      : 'border-zinc-800/80 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  {/* Grip Handle & Checkbox & Title */}
                  <div
                    className="flex items-center gap-2 flex-1 cursor-pointer truncate"
                    onClick={() => {
                      setActiveSectionId(section.id);
                      setRightPanelTab('section_edit');
                    }}
                  >
                    <GripVertical className="w-3.5 h-3.5 text-zinc-600 group-hover:text-zinc-400 shrink-0" />
                    <input
                      type="checkbox"
                      checked={section.enabled}
                      onChange={() => handleToggleSection(section.id)}
                      onClick={(e) => e.stopPropagation()}
                      className="rounded bg-zinc-800 border-zinc-700 text-blue-600 focus:ring-0 focus:ring-offset-0 w-3.5 h-3.5 cursor-pointer shrink-0"
                    />
                    <span className="truncate">{section.title}</span>
                  </div>

                  {/* Move Up/Down & Delete buttons */}
                  <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMoveSection(idx, 'up')}
                      className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 disabled:opacity-20"
                      title="Move up"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === (profile.sections || []).length - 1}
                      onClick={() => handleMoveSection(idx, 'down')}
                      className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 disabled:opacity-20"
                      title="Move down"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    {(section.type === 'custom_markdown' || section.type === 'leetcode' || section.type === 'research') && (
                      <button
                        type="button"
                        onClick={() => handleDeleteSection(section.id)}
                        className="p-1 rounded hover:bg-red-950 text-red-400 hover:text-red-300"
                        title="Delete section"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick preset switch indicator */}
          <div className="p-3 border-t border-zinc-800 bg-zinc-900/30 text-xs">
            <div className="flex items-center justify-between text-zinc-400">
              <span className="text-[11px]">Active Preset:</span>
              <button
                type="button"
                onClick={() => setRightPanelTab('theme')}
                className="text-blue-400 font-semibold hover:underline capitalize"
              >
                {profile.theme.preset} →
              </button>
            </div>
          </div>
        </aside>

        {/* ================= CENTER PANEL: LIVE GITHUB README PREVIEW ================= */}
        <main id="builder-center-preview" className="flex-1 flex flex-col bg-[#080B13] p-2 sm:p-4 overflow-hidden">
          <ReadmePreview
            profile={profile}
            onEditSection={(secId) => {
              setActiveSectionId(secId);
              setRightPanelTab('section_edit');
            }}
            onMoveSection={handleMoveSection}
            onReorderSections={(dragIdx, dropIdx) => {
              updateProfile((prev) => {
                const sections = [...prev.sections];
                const [removed] = sections.splice(dragIdx, 1);
                sections.splice(dropIdx, 0, removed);
                return { ...prev, sections };
              });
            }}
            onToggleSection={handleToggleSection}
            onOpenGifModal={() => setIsGifModalOpen(true)}
            onOpenSetupGuide={() => setIsPublishModalOpen(true)}
          />
        </main>

        {/* ================= RIGHT PANEL: CUSTOMIZATION INSPECTOR ================= */}
        <aside
          id="builder-right-inspector"
          className="w-full md:w-80 lg:w-96 border-l border-zinc-800 bg-[#0B0F19] flex flex-col shrink-0 overflow-hidden"
        >
          {/* Tabs */}
          <div className="grid grid-cols-4 p-1.5 border-b border-zinc-800 bg-zinc-900/40 text-xs">
            <button
              id="tab-inspector-section"
              type="button"
              onClick={() => setRightPanelTab('section_edit')}
              className={`py-1.5 rounded-lg font-medium transition-all ${
                rightPanelTab === 'section_edit' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Section
            </button>
            <button
              id="tab-inspector-theme"
              type="button"
              onClick={() => setRightPanelTab('theme')}
              className={`py-1.5 rounded-lg font-medium transition-all ${
                rightPanelTab === 'theme' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Themes
            </button>
            <button
              id="tab-inspector-skills"
              type="button"
              onClick={() => setRightPanelTab('skills')}
              className={`py-1.5 rounded-lg font-medium transition-all ${
                rightPanelTab === 'skills' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Skills
            </button>
            <button
              id="tab-inspector-stats"
              type="button"
              onClick={() => setRightPanelTab('stats')}
              className={`py-1.5 rounded-lg font-medium transition-all ${
                rightPanelTab === 'stats' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Widgets
            </button>
          </div>

          {/* Inspector Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs">
            {/* 1. SECTION EDIT TAB */}
            {rightPanelTab === 'section_edit' && activeSection && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-blue-400" />
                    Edit: {activeSection.title}
                  </h4>
                  <Badge variant={activeSection.enabled ? 'success' : 'secondary'}>
                    {activeSection.enabled ? 'Enabled' : 'Disabled'}
                  </Badge>
                </div>

                {/* AI Regeneration Tool */}
                {(activeSection.type === 'about' || activeSection.type === 'custom_markdown') && (
                  <div className="p-3.5 rounded-xl bg-gradient-to-br from-blue-950/40 to-indigo-950/40 border border-blue-800/40 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-blue-300 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        Smart Section Regeneration
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={regenerationTone}
                        onChange={(e) => setRegenerationTone(e.target.value as any)}
                        className="flex-1 px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs focus:outline-none"
                      >
                        <option value="professional">Professional</option>
                        <option value="technical">Deep Technical</option>
                        <option value="recruiter">Recruiter-Focused</option>
                        <option value="concise">Minimal / Concise</option>
                        <option value="friendly">Friendly</option>
                        <option value="opensource">Open Source Focus</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleRegenerateSectionWithAi(activeSection)}
                        disabled={isRegeneratingSection}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium flex items-center gap-1.5 shadow transition-all disabled:opacity-50"
                      >
                        {isRegeneratingSection ? (
                          <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <Wand2 className="w-3.5 h-3.5" />
                        )}
                        <span>Rewrite</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Section Title */}
                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-medium">Section Title</label>
                  <input
                    type="text"
                    value={activeSection.title}
                    onChange={(e) => {
                      const newTitle = e.target.value;
                      updateProfile((prev) => ({
                        ...prev,
                        sections: prev.sections.map((s) => (s.id === activeSection.id ? { ...s, title: newTitle } : s)),
                      }));
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Specific Section Fields: HEADER */}
                {activeSection.type === 'header' && (
                  <div className="space-y-3 pt-2 border-t border-zinc-800">
                    <div className="space-y-1">
                      <label className="text-zinc-400 font-medium">Full Name</label>
                      <input
                        type="text"
                        value={profile.identity.name}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateProfile((prev) => ({
                            ...prev,
                            identity: { ...prev.identity, name: val },
                          }));
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-zinc-400 font-medium">Headline / Subtitle</label>
                      <input
                        type="text"
                        value={profile.identity.headline}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateProfile((prev) => ({
                            ...prev,
                            identity: { ...prev.identity, headline: val },
                          }));
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-zinc-400 font-medium">Header Banner Style</label>
                      <select
                        value={profile.theme.headerStyle}
                        onChange={(e) => {
                          const val = e.target.value as any;
                          updateProfile((prev) => ({
                            ...prev,
                            theme: { ...prev.theme, headerStyle: val },
                          }));
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs"
                      >
                        <option value="standard">Standard Typing SVG</option>
                        <option value="capsule">Dynamic SVG Wave / Capsule</option>
                        <option value="minimal">Minimalist Line</option>
                        <option value="terminal">Terminal Bash Command</option>
                        <option value="banner">Custom Image Banner</option>
                      </select>
                    </div>

                    {/* GIF Banner Settings */}
                    <div className="pt-2 border-t border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-pink-300 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                          GIF / Visual Header Banner
                        </span>
                        <button
                          type="button"
                          onClick={() => setIsGifModalOpen(true)}
                          className="px-2 py-1 rounded bg-pink-500/20 hover:bg-pink-500/30 text-pink-300 text-[11px] font-semibold border border-pink-500/30 transition-colors"
                        >
                          {profile.gifBanner?.url ? 'Change GIF' : '+ Select GIF'}
                        </button>
                      </div>

                      {profile.gifBanner?.url && (
                        <div className="p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2 text-xs">
                          <div className="flex items-center gap-2">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={profile.gifBanner.url}
                              alt="Current GIF"
                              className="w-16 h-10 object-cover rounded border border-zinc-700 bg-black"
                            />
                            <div className="flex-1 truncate">
                              <span className="text-[11px] text-zinc-300 font-mono block truncate">
                                {profile.gifBanner.url}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  updateProfile((prev) => {
                                    const { gifBanner, ...rest } = prev;
                                    return { ...rest, gifBanner: undefined };
                                  });
                                }}
                                className="text-[10px] text-red-400 hover:text-red-300 font-medium underline"
                              >
                                Remove GIF Banner
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <div>
                              <label className="text-[10px] text-zinc-400 block mb-1">Banner Size / Width</label>
                              <select
                                value={profile.gifBanner.width?.toString() || '480'}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  updateProfile((prev) => ({
                                    ...prev,
                                    gifBanner: prev.gifBanner ? { ...prev.gifBanner, width: val } : undefined,
                                  }));
                                }}
                                className="w-full px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-xs text-zinc-200"
                              >
                                <option value="320">Compact (320px)</option>
                                <option value="480">Medium (480px) - Recommended</option>
                                <option value="600">Large (600px)</option>
                                <option value="100%">Full Width (100%)</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-[10px] text-zinc-400 block mb-1">Placement</label>
                              <select
                                value={profile.gifBanner.placement || 'header'}
                                onChange={(e) => {
                                  const val = e.target.value as any;
                                  updateProfile((prev) => ({
                                    ...prev,
                                    gifBanner: prev.gifBanner ? { ...prev.gifBanner, placement: val } : undefined,
                                  }));
                                }}
                                className="w-full px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-xs text-zinc-200"
                              >
                                <option value="header">Top Header</option>
                                <option value="about">About Section</option>
                                <option value="footer">Footer</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Specific Section Fields: TERMINAL CARD */}
                {activeSection.type === 'terminal_card' && (
                  <div className="space-y-3 pt-2 border-t border-zinc-800">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-cyan-300 text-xs flex items-center gap-1">
                        <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                        Neofetch Terminal Card Config
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsGifModalOpen(true)}
                        className="px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 text-[10px] font-semibold border border-pink-500/30"
                      >
                        + Add GIF
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-400">Terminal Theme</label>
                        <select
                          value={profile.terminalCard?.themeColor || 'cyan'}
                          onChange={(e) => {
                            const val = e.target.value as any;
                            updateProfile((p) => ({
                              ...p,
                              terminalCard: {
                                ...(p.terminalCard || {
                                  enabled: true,
                                  os: '',
                                  uptime: '',
                                  host: p.identity?.company || '',
                                  role: p.identity?.headline || p.identity?.developerFingerprint || '',
                                  ide: '',
                                  programmingLanguages: (p.skills || []).slice(0, 4).map((s) => s?.name || '').filter(Boolean).join(', '),
                                  frameworks: '',
                                  spokenLanguages: '',
                                  repos: p.repositories?.length || 0,
                                  stars: (p.repositories || []).reduce((acc, r) => acc + (r?.stars || 0), 0) || 0,
                                  avatarEffect: 'photo_clean',
                                }),
                                themeColor: val,
                              },
                            }));
                          }}
                          className="w-full px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs"
                        >
                          <option value="cyan">Neon Cyan (Refined)</option>
                          <option value="matrix_green">Matrix Green (Terminal)</option>
                          <option value="amber">Amber Phosphor</option>
                          <option value="dracula">Dracula Violet</option>
                          <option value="tokyonight">Tokyo Night</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-400">Avatar Graphic</label>
                        <select
                          value={profile.terminalCard?.avatarEffect || 'photo_clean'}
                          onChange={(e) => {
                            const val = e.target.value as any;
                            updateProfile((p) => ({
                              ...p,
                              terminalCard: {
                                ...(p.terminalCard || {
                                  enabled: true,
                                  os: '',
                                  uptime: '',
                                  host: p.identity?.company || '',
                                  role: p.identity?.headline || p.identity?.developerFingerprint || '',
                                  ide: '',
                                  programmingLanguages: (p.skills || []).slice(0, 4).map((s) => s?.name || '').filter(Boolean).join(', '),
                                  frameworks: '',
                                  spokenLanguages: '',
                                  repos: p.repositories?.length || 0,
                                  stars: (p.repositories || []).reduce((acc, r) => acc + (r?.stars || 0), 0) || 0,
                                  themeColor: 'cyan',
                                }),
                                avatarEffect: val,
                              },
                            }));
                          }}
                          className="w-full px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs"
                        >
                          <option value="photo_clean">Crystal Clear Portrait (Best Quality)</option>
                          <option value="pixel_cyber">Cyber High-Contrast</option>
                          <option value="subtle_monochrome">Studio Monochrome</option>
                          <option value="halftone_ascii">Subtle Matrix Dots</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-400">Operating System (OS)</label>
                      <input
                        type="text"
                        value={profile.terminalCard?.os || ''}
                        placeholder="e.g. Linux / Windows 11"
                        onChange={(e) => {
                          const val = e.target.value;
                          updateProfile((p) => ({
                            ...p,
                            terminalCard: {
                              ...(p.terminalCard || ({} as any)),
                              os: val,
                            },
                          }));
                        }}
                        className="w-full px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-400">Host / Org</label>
                        <input
                          type="text"
                          value={profile.terminalCard?.host || profile.identity?.company || ''}
                          placeholder="e.g. Company or Org"
                          onChange={(e) => {
                            const val = e.target.value;
                            updateProfile((p) => ({
                              ...p,
                              terminalCard: {
                                ...(p.terminalCard || ({} as any)),
                                host: val,
                              },
                            }));
                          }}
                          className="w-full px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-zinc-400">IDE / Editor</label>
                        <input
                          type="text"
                          value={profile.terminalCard?.ide || ''}
                          placeholder="e.g. VS Code / Neovim"
                          onChange={(e) => {
                            const val = e.target.value;
                            updateProfile((p) => ({
                              ...p,
                              terminalCard: {
                                ...(p.terminalCard || ({} as any)),
                                ide: val,
                              },
                            }));
                          }}
                          className="w-full px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-400">Role / Position</label>
                      <input
                        type="text"
                        value={profile.terminalCard?.role || profile.identity?.headline || ''}
                        placeholder="e.g. Full-Stack Software Engineer"
                        onChange={(e) => {
                          const val = e.target.value;
                          updateProfile((p) => ({
                            ...p,
                            terminalCard: {
                              ...(p.terminalCard || ({} as any)),
                              role: val,
                            },
                          }));
                        }}
                        className="w-full px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-400">Programming Languages</label>
                      <input
                        type="text"
                        value={profile.terminalCard?.programmingLanguages || ''}
                        placeholder="e.g. TypeScript, Python, Go"
                        onChange={(e) => {
                          const val = e.target.value;
                          updateProfile((p) => ({
                            ...p,
                            terminalCard: {
                              ...(p.terminalCard || ({} as any)),
                              programmingLanguages: val,
                            },
                          }));
                        }}
                        className="w-full px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-400">Frameworks / Stack</label>
                      <input
                        type="text"
                        value={profile.terminalCard?.frameworks || ''}
                        placeholder="e.g. React, Next.js, Node.js"
                        onChange={(e) => {
                          const val = e.target.value;
                          updateProfile((p) => ({
                            ...p,
                            terminalCard: {
                              ...(p.terminalCard || ({} as any)),
                              frameworks: val,
                            },
                          }));
                        }}
                        className="w-full px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      <div>
                        <label className="text-[9px] text-zinc-500 block">Commits</label>
                        <input
                          type="number"
                          value={profile.terminalCard?.commits ?? ''}
                          placeholder="e.g. 1200"
                          onChange={(e) => {
                            const val = e.target.value ? parseInt(e.target.value, 10) : undefined;
                            updateProfile((p) => ({
                              ...p,
                              terminalCard: { ...(p.terminalCard || ({} as any)), commits: val },
                            }));
                          }}
                          className="w-full px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-zinc-500 block">Stars</label>
                        <input
                          type="number"
                          value={profile.terminalCard?.stars ?? ''}
                          placeholder="e.g. 50"
                          onChange={(e) => {
                            const val = e.target.value ? parseInt(e.target.value, 10) : undefined;
                            updateProfile((p) => ({
                              ...p,
                              terminalCard: { ...(p.terminalCard || ({} as any)), stars: val },
                            }));
                          }}
                          className="w-full px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-zinc-500 block">Lines of Code</label>
                        <input
                          type="number"
                          value={profile.terminalCard?.linesOfCode ?? ''}
                          placeholder="e.g. 250000"
                          onChange={(e) => {
                            const val = e.target.value ? parseInt(e.target.value, 10) : undefined;
                            updateProfile((p) => ({
                              ...p,
                              terminalCard: { ...(p.terminalCard || ({} as any)), linesOfCode: val },
                            }));
                          }}
                          className="w-full px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Specific Section Fields: ABOUT */}
                {activeSection.type === 'about' && (
                  <div className="space-y-2 pt-2 border-t border-zinc-800">
                    <label className="text-zinc-400 font-medium">About Text (Markdown supported)</label>
                    <textarea
                      rows={8}
                      value={profile.aboutText}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateProfile((prev) => ({ ...prev, aboutText: val }));
                      }}
                      className="w-full p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 leading-relaxed"
                    />
                  </div>
                )}

                {/* Specific Section Fields: LEETCODE */}
                {activeSection.type === 'leetcode' && (
                  <div className="space-y-3 pt-2 border-t border-zinc-800">
                    <div className="space-y-1">
                      <label className="text-zinc-400 font-medium">LeetCode Username</label>
                      <input
                        type="text"
                        placeholder="your_leetcode_handle"
                        value={profile.leetcode?.username || profile.identity.username}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateProfile((prev) => ({
                            ...prev,
                            leetcode: {
                              ...(prev.leetcode || {
                                showStatsCard: true,
                                showSolvedDistribution: true,
                                showContestRating: true,
                                showStreak: true,
                                showContributionGraph: true,
                                theme: 'dark',
                              }),
                              username: val,
                            },
                          }));
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-zinc-400 font-medium">Card Theme</label>
                      <select
                        value={profile.leetcode?.theme || 'dark'}
                        onChange={(e) => {
                          const val = e.target.value as any;
                          updateProfile((prev) => ({
                            ...prev,
                            leetcode: {
                              ...(prev.leetcode || {
                                username: prev.identity.username,
                                showStatsCard: true,
                                showSolvedDistribution: true,
                                showContestRating: true,
                                showStreak: true,
                                showContributionGraph: true,
                              }),
                              theme: val,
                            },
                          }));
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs"
                      >
                        <option value="dark">Dark</option>
                        <option value="light">Light</option>
                        <option value="nordic">Nordic</option>
                        <option value="radical">Radical</option>
                        <option value="unicorn">Unicorn</option>
                        <option value="forest">Forest</option>
                        <option value="sunset">Sunset</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Specific Section Fields: RESEARCH */}
                {activeSection.type === 'research' && (
                  <div className="space-y-3 pt-2 border-t border-zinc-800">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-zinc-300">Publications & Papers</span>
                      <button
                        type="button"
                        onClick={() => {
                          const newItem: ResearchItem = {
                            id: `res-${Date.now()}`,
                            title: 'New Research Publication',
                            venueOrJournal: 'IEEE Conference',
                            year: '2024',
                            paperUrl: 'https://arxiv.org',
                            citations: 5,
                            platform: 'arxiv',
                          };
                          updateProfile((prev) => ({
                            ...prev,
                            research: [...(prev.research || []), newItem],
                          }));
                        }}
                        className="px-2 py-0.5 rounded bg-blue-600 text-white text-[11px] font-medium"
                      >
                        + Add Paper
                      </button>
                    </div>

                    <div className="space-y-2 max-h-72 overflow-y-auto">
                      {(profile.research || []).map((paper, pIdx) => (
                        <div key={paper.id} className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 space-y-2">
                          <input
                            type="text"
                            value={paper.title}
                            placeholder="Paper title"
                            onChange={(e) => {
                              const val = e.target.value;
                              updateProfile((prev) => ({
                                ...prev,
                                research: prev.research?.map((r, i) => (i === pIdx ? { ...r, title: val } : r)),
                              }));
                            }}
                            className="w-full px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs font-semibold"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={paper.venueOrJournal || ''}
                              placeholder="Journal / Conference"
                              onChange={(e) => {
                                const val = e.target.value;
                                updateProfile((prev) => ({
                                  ...prev,
                                  research: prev.research?.map((r, i) => (i === pIdx ? { ...r, venueOrJournal: val } : r)),
                                }));
                              }}
                              className="px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-300 text-[11px]"
                            />
                            <input
                              type="text"
                              value={paper.paperUrl || ''}
                              placeholder="Paper URL"
                              onChange={(e) => {
                                const val = e.target.value;
                                updateProfile((prev) => ({
                                  ...prev,
                                  research: prev.research?.map((r, i) => (i === pIdx ? { ...r, paperUrl: val } : r)),
                                }));
                              }}
                              className="px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-300 text-[11px] font-mono"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Specific Section Fields: SOCIAL LINKS & CONNECT */}
                {activeSection.type === 'social_links' && (
                  <div className="space-y-3 pt-2 border-t border-zinc-800">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-zinc-300">Connect & Social Badges</span>
                      <span className="text-[10px] text-zinc-500">{profile.socials.length} links</span>
                    </div>

                    {/* Quick Add Presets */}
                    <div className="space-y-1">
                      <label className="text-[11px] text-zinc-400">Quick Add Platform</label>
                      <div className="flex flex-wrap gap-1">
                        {[
                          { name: 'Gmail', platform: 'Email', color: 'bg-red-950 text-red-300' },
                          { name: 'LeetCode', platform: 'LeetCode', color: 'bg-amber-950 text-amber-300' },
                          { name: 'Scholar', platform: 'Google Scholar', color: 'bg-blue-950 text-blue-300' },
                          { name: 'arXiv', platform: 'arXiv', color: 'bg-rose-950 text-rose-300' },
                          { name: 'HuggingFace', platform: 'HuggingFace', color: 'bg-yellow-950 text-yellow-300' },
                          { name: 'Codeforces', platform: 'Codeforces', color: 'bg-cyan-950 text-cyan-300' },
                          { name: 'LinkedIn', platform: 'LinkedIn', color: 'bg-sky-950 text-sky-300' },
                          { name: 'Twitter/X', platform: 'Twitter', color: 'bg-zinc-800 text-zinc-300' },
                        ].map((p) => (
                          <button
                            key={p.name}
                            type="button"
                            onClick={() => {
                              const newLink: SocialLink = {
                                id: `soc-${Date.now()}`,
                                platform: p.platform,
                                usernameOrUrl: profile.identity.username || '',
                                label: p.name,
                              };
                              updateProfile((prev) => ({
                                ...prev,
                                socials: [...prev.socials, newLink],
                              }));
                            }}
                            className={`px-2 py-0.5 rounded text-[10px] font-medium border border-zinc-700/60 ${p.color} hover:opacity-80 transition-opacity`}
                          >
                            + {p.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Social List */}
                    <div className="space-y-2 max-h-72 overflow-y-auto">
                      {profile.socials.map((soc, sIdx) => (
                        <div key={soc.id} className="p-2 rounded-xl border border-zinc-800 bg-zinc-900/60 flex items-center gap-2">
                          <input
                            type="text"
                            value={soc.label || soc.platform}
                            onChange={(e) => {
                              const val = e.target.value;
                              updateProfile((prev) => ({
                                ...prev,
                                socials: prev.socials.map((s, i) => (i === sIdx ? { ...s, label: val } : s)),
                              }));
                            }}
                            className="w-24 px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-100 text-xs font-medium"
                          />
                          <input
                            type="text"
                            value={soc.usernameOrUrl}
                            placeholder="URL or username"
                            onChange={(e) => {
                              const val = e.target.value;
                              updateProfile((prev) => ({
                                ...prev,
                                socials: prev.socials.map((s, i) => (i === sIdx ? { ...s, usernameOrUrl: val } : s)),
                              }));
                            }}
                            className="flex-1 px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs font-mono"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              updateProfile((prev) => ({
                                ...prev,
                                socials: prev.socials.filter((_, i) => i !== sIdx),
                              }));
                            }}
                            className="p-1 text-zinc-500 hover:text-red-400"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Specific Section Fields: CUSTOM MARKDOWN */}
                {activeSection.type === 'custom_markdown' && (
                  <div className="space-y-3 pt-2 border-t border-zinc-800">
                    {/* Section Image Option */}
                    <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-semibold text-zinc-300 flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
                          <span>Section Image / Banner / GIF</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => setIsGifModalOpen(true)}
                          className="px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 text-[10px] font-semibold border border-pink-500/30"
                        >
                          Choose GIF
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        <input
                          type="text"
                          placeholder="https://example.com/image.png or .gif URL"
                          value={activeSection.customImageUrl || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateProfile((prev) => ({
                              ...prev,
                              sections: prev.sections.map((s) =>
                                s.id === activeSection.id ? { ...s, customImageUrl: val } : s
                              ),
                            }));
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs font-mono placeholder-zinc-600 focus:outline-none focus:border-blue-500"
                        />

                        {activeSection.customImageUrl && (
                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <div>
                              <label className="text-[10px] text-zinc-400">Image Alt Text</label>
                              <input
                                type="text"
                                placeholder="Image description"
                                value={activeSection.customImageAlt || ''}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  updateProfile((prev) => ({
                                    ...prev,
                                    sections: prev.sections.map((s) =>
                                      s.id === activeSection.id ? { ...s, customImageAlt: val } : s
                                    ),
                                  }));
                                }}
                                className="w-full px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] text-zinc-400">Alignment</label>
                              <select
                                value={activeSection.customImageAlignment || 'center'}
                                onChange={(e) => {
                                  const val = e.target.value as any;
                                  updateProfile((prev) => ({
                                    ...prev,
                                    sections: prev.sections.map((s) =>
                                      s.id === activeSection.id ? { ...s, customImageAlignment: val } : s
                                    ),
                                  }));
                                }}
                                className="w-full px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs"
                              >
                                <option value="center">Center</option>
                                <option value="left">Left</option>
                                <option value="right">Right</option>
                              </select>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-zinc-400 font-medium">Custom Markdown Content</label>
                      <textarea
                        rows={8}
                        value={activeSection.customContent || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateProfile((prev) => ({
                            ...prev,
                            sections: prev.sections.map((s) =>
                              s.id === activeSection.id ? { ...s, customContent: val } : s
                            ),
                          }));
                        }}
                        className="w-full p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 font-mono text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 leading-relaxed"
                      />
                    </div>
                  </div>
                )}

                {/* Specific Section Fields: FEATURED REPOSITORIES */}
                {activeSection.type === 'featured_projects' && (
                  <div className="space-y-3 pt-2 border-t border-zinc-800">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-zinc-300">Featured Repositories</span>
                      <span className="text-[10px] text-zinc-500">Toggle featured projects</span>
                    </div>

                    <div className="space-y-2 max-h-72 overflow-y-auto">
                      {(profile.repositories || []).filter((r) => r && r.name).map((repo) => (
                        <div
                          key={repo.name}
                          className={`p-2.5 rounded-xl border text-xs flex items-center justify-between transition-colors ${
                            repo.isFeatured ? 'border-blue-500/80 bg-blue-950/20' : 'border-zinc-800 bg-zinc-900/40'
                          }`}
                        >
                          <div className="truncate mr-2">
                            <span className="font-semibold text-zinc-200 block truncate">{repo.name}</span>
                            <span className="text-[10px] text-zinc-500 flex items-center gap-1">
                              <Star className="w-3 h-3 text-amber-400 fill-amber-400/20" />
                              <span>{repo.stars || 0} stars</span>
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              updateProfile((prev) => ({
                                ...prev,
                                repositories: (prev.repositories || []).map((r) =>
                                  r?.name === repo.name ? { ...r, isFeatured: !r.isFeatured } : r
                                ),
                              }));
                            }}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                              repo.isFeatured ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            {repo.isFeatured ? 'Featured' : 'Include'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. THEMES & LAYOUT TAB */}
            {rightPanelTab === 'theme' && (
              <div className="space-y-5">
                <div>
                  <h4 className="font-bold text-white text-sm mb-1">Preset Themes</h4>
                  <p className="text-zinc-400 text-[11px]">Instant design system switch</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {Object.values(TEMPLATE_DEFINITIONS).map((tmpl) => (
                    <button
                      key={tmpl.id}
                      type="button"
                      onClick={() => handleSelectTemplate(tmpl.id)}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        profile.theme.preset === tmpl.id
                          ? 'border-blue-500 bg-blue-950/30 ring-1 ring-blue-500'
                          : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                      }`}
                    >
                      <span className="font-bold text-white block">{tmpl.name}</span>
                      <span className="text-[10px] text-zinc-400 line-clamp-1">{tmpl.badge}</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-3 pt-3 border-t border-zinc-800">
                  <h5 className="font-semibold text-zinc-200 text-xs">Layout & Formatting</h5>

                  {/* Alignment */}
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Alignment</span>
                    <div className="flex rounded-lg bg-zinc-900 p-0.5 border border-zinc-800">
                      <button
                        type="button"
                        onClick={() => updateProfile((p) => ({ ...p, theme: { ...p.theme, alignment: 'left' } }))}
                        className={`px-3 py-1 rounded text-xs ${
                          profile.theme.alignment === 'left' ? 'bg-zinc-800 text-white' : 'text-zinc-400'
                        }`}
                      >
                        Left
                      </button>
                      <button
                        type="button"
                        onClick={() => updateProfile((p) => ({ ...p, theme: { ...p.theme, alignment: 'center' } }))}
                        className={`px-3 py-1 rounded text-xs ${
                          profile.theme.alignment === 'center' ? 'bg-zinc-800 text-white' : 'text-zinc-400'
                        }`}
                      >
                        Center
                      </button>
                    </div>
                  </div>

                  {/* Badge Style */}
                  <div className="space-y-1">
                    <label className="text-zinc-400">Shields.io Badge Style</label>
                    <select
                      value={profile.theme.badgeStyle}
                      onChange={(e) => {
                        const val = e.target.value as any;
                        updateProfile((p) => ({ ...p, theme: { ...p.theme, badgeStyle: val } }));
                      }}
                      className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs"
                    >
                      <option value="for-the-badge">For-the-Badge (Bold & Modern)</option>
                      <option value="flat">Flat</option>
                      <option value="flat-square">Flat Square</option>
                      <option value="plastic">Plastic</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* 3. SKILLS CATALOG TAB */}
            {rightPanelTab === 'skills' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm">Technology Database</h4>
                  <Badge variant="accent">{profile.skills.length} Selected</Badge>
                </div>

                {/* Display Mode */}
                <div className="space-y-1">
                  <label className="text-zinc-400">Display Style</label>
                  <select
                    value={profile.theme.skillDisplayMode}
                    onChange={(e) => {
                      const val = e.target.value as any;
                      updateProfile((p) => ({ ...p, theme: { ...p.theme, skillDisplayMode: val } }));
                    }}
                    className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs"
                  >
                    <option value="skillicons">SkillIcons Animated Grid (Recommended)</option>
                    <option value="badges">Shields.io Badges</option>
                    <option value="categorized_grid">Categorized Group Lists</option>
                    <option value="compact_text">Compact Inline Code</option>
                  </select>
                </div>

                {/* Search */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={skillSearchQuery}
                    onChange={(e) => setSkillSearchQuery(e.target.value)}
                    placeholder="Search 150+ technologies..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-100 text-xs focus:outline-none"
                  />
                </div>

                {/* Category filters */}
                <div className="flex flex-wrap gap-1">
                  {['all', 'languages', 'frontend', 'backend', 'database', 'cloud', 'ai_ml', 'devops', 'tools'].map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSkillCategoryFilter(cat)}
                        className={`px-2 py-0.5 rounded text-[10px] uppercase font-semibold transition-colors ${
                          skillCategoryFilter === cat ? 'bg-blue-600 text-white' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>

                {/* Available Skills List */}
                <div className="max-h-60 overflow-y-auto space-y-1 p-1 bg-zinc-900/40 rounded-xl border border-zinc-800">
                  {availableSkills.map((skill) => {
                    const isSelected = activeSkillIds.has(skill.name.toLowerCase().replace(/\s+/g, '-'));
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between p-1.5 rounded-lg hover:bg-zinc-800/80 text-xs transition-colors"
                      >
                        <span className="text-zinc-200 font-medium">{skill.name}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const skillId = skill.name.toLowerCase().replace(/\s+/g, '-');
                            if (isSelected) {
                              updateProfile((prev) => ({
                                ...prev,
                                skills: prev.skills.filter((s) => s.id !== skillId),
                              }));
                            } else {
                              const newSkill: SkillItem = {
                                id: skillId,
                                name: skill.name,
                                category: skill.category,
                                iconSlug: skill.iconSlug,
                                badgeColor: skill.badgeColor,
                                logoColor: skill.logoColor,
                                level: 'advanced',
                              };
                              updateProfile((prev) => ({
                                ...prev,
                                skills: [...prev.skills, newSkill],
                              }));
                            }
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                            isSelected ? 'bg-red-950/60 text-red-300 border border-red-800/50' : 'bg-blue-600 text-white'
                          }`}
                        >
                          {isSelected ? 'Remove' : '+ Add'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. GITHUB & LEETCODE WIDGETS & ANIMATIONS TAB */}
            {rightPanelTab === 'stats' && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-white text-sm mb-1">Widgets & Dynamic Animations</h4>
                  <p className="text-zinc-400 text-[11px]">Contribution snake, analytics cards, and graph themes</p>
                </div>

                {/* Snake Animation Theme */}
                <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-950/30 to-teal-950/20 border border-emerald-800/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-emerald-300 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-emerald-400" />
                      Contribution Snake Theme
                    </span>
                    <input
                      type="checkbox"
                      checked={profile.statsConfig.showSnakeAnimation}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        updateProfile((p) => ({
                          ...p,
                          statsConfig: { ...p.statsConfig, showSnakeAnimation: checked },
                        }));
                      }}
                      className="rounded bg-zinc-800 border-zinc-700 text-emerald-500 focus:ring-0 w-3.5 h-3.5 cursor-pointer"
                    />
                  </div>

                  {profile.statsConfig.showSnakeAnimation && (
                    <select
                      value={profile.statsConfig.snakeTheme || 'matrix-green'}
                      onChange={(e) => {
                        const val = e.target.value as any;
                        updateProfile((p) => ({
                          ...p,
                          statsConfig: { ...p.statsConfig, snakeTheme: val },
                        }));
                      }}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs"
                    >
                      <option value="matrix-green">Matrix Green (Classic)</option>
                      <option value="neon-cyan">Cyber Neon Cyan</option>
                      <option value="vaporwave">Vaporwave Violet</option>
                      <option value="sunset-fire">Sunset Solar Fire</option>
                      <option value="github-dark">GitHub Dark</option>
                    </select>
                  )}
                </div>

                {/* Overall Widget Theme */}
                <div className="space-y-1">
                  <label className="text-zinc-400">Stats Cards Theme</label>
                  <select
                    value={profile.statsConfig.theme}
                    onChange={(e) => {
                      const val = e.target.value as any;
                      updateProfile((p) => ({ ...p, statsConfig: { ...p.statsConfig, theme: val } }));
                    }}
                    className="w-full px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs"
                  >
                    <option value="radical">Radical (Vibrant)</option>
                    <option value="tokyonight">Tokyo Night</option>
                    <option value="github_dark">GitHub Dark</option>
                    <option value="dracula">Dracula</option>
                    <option value="nord">Nord</option>
                    <option value="catppuccin_mocha">Catppuccin Mocha</option>
                    <option value="gruvbox">Gruvbox</option>
                    <option value="one_dark">One Dark</option>
                  </select>
                </div>

                {/* Toggles */}
                <div className="space-y-2 pt-2 border-t border-zinc-800">
                  {[
                    { key: 'showStatsCard', label: 'GitHub Overall Stats Card' },
                    { key: 'showStreakStats', label: 'Commit Streak Stats' },
                    { key: 'showTopLangs', label: 'Top Languages Card' },
                    { key: 'show3DContributionCard', label: '3D Isometric Profile Details' },
                    { key: 'showActivityGraph', label: 'Activity Graph' },
                    { key: 'showTrophies', label: 'GitHub Profile Trophies' },
                    { key: 'showProfileViews', label: 'Profile Views Counter' },
                    { key: 'hideBorder', label: 'Hide Widget Borders' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center justify-between p-2 rounded-lg bg-zinc-900/60 border border-zinc-800/80 cursor-pointer"
                    >
                      <span className="text-zinc-300 text-xs">{item.label}</span>
                      <input
                        type="checkbox"
                        checked={(profile.statsConfig as any)[item.key]}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          updateProfile((p) => ({
                            ...p,
                            statsConfig: { ...p.statsConfig, [item.key]: checked },
                          }));
                        }}
                        className="rounded bg-zinc-800 border-zinc-700 text-blue-600 focus:ring-0 w-3.5 h-3.5"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* MODALS */}
      <HealthScoreModal
        isOpen={isHealthModalOpen}
        onClose={() => setIsHealthModalOpen(false)}
        report={healthReport}
      />

      <GitHubPublishModal
        isOpen={isPublishModalOpen}
        onClose={() => setIsPublishModalOpen(false)}
        profile={profile}
      />

      <PrivacyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
        onClearData={() => {
          localStorage.removeItem('gitprofile_autosave');
          onReset();
        }}
      />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTemplate={handleSelectTemplate}
        onCopyMarkdown={handleCopyReadme}
        onDownloadMarkdown={handleDownloadReadme}
        onExportJson={handleExportJson}
        onOpenHealth={() => setIsHealthModalOpen(true)}
        onOpenPublish={() => setIsPublishModalOpen(true)}
        onSelectSection={(type) => {
          const match = (profile.sections || []).find((s) => s.type === type);
          if (match) {
            setActiveSectionId(match.id);
            setRightPanelTab('section_edit');
          }
        }}
      />

      <GifGalleryModal
        isOpen={isGifModalOpen}
        onClose={() => setIsGifModalOpen(false)}
        onSelectGif={handleSelectGif}
        currentGifUrl={profile.gifBanner?.url}
      />
    </div>
  );
}
