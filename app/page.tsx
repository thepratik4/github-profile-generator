'use client';

import React, { useState, useMemo, useSyncExternalStore } from 'react';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeatureShowcase } from '@/components/landing/FeatureShowcase';
import { TemplateGallery } from '@/components/landing/TemplateGallery';
import { OnboardingWizard } from '@/components/onboarding/OnboardingWizard';
import { ProfileBuilder } from '@/components/builder/ProfileBuilder';
import { ReadmePreview } from '@/components/preview/ReadmePreview';
import { createInitialDemoProfile, normalizeProfileData } from '@/lib/initial-data';
import { ProfileData, TemplatePreset } from '@/types/profile';
import { applyTemplateToProfile } from '@/lib/templates';
import { Github, Sparkles, Code2, Heart, ExternalLink, Zap } from 'lucide-react';

function subscribeStorage(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

function getStorageSnapshot(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('gitprofile_autosave');
}

export default function HomePage() {
  const [view, setView] = useState<'landing' | 'onboarding' | 'builder'>('landing');
  const [customProfile, setCustomProfile] = useState<ProfileData | null>(null);
  const [landingPreviewProfile, setLandingPreviewProfile] = useState<ProfileData>(createInitialDemoProfile);
  const [onboardingUsername, setOnboardingUsername] = useState<string>('');

  const savedStorageSnapshot = useSyncExternalStore(
    subscribeStorage,
    getStorageSnapshot,
    () => null
  );

  const defaultProfile = useMemo(() => {
    if (!savedStorageSnapshot) return createInitialDemoProfile();
    try {
      const parsed = JSON.parse(savedStorageSnapshot);
      if (parsed && parsed.identity && Array.isArray(parsed.sections)) {
        const initial = createInitialDemoProfile();
        return {
          ...initial,
          ...parsed,
          identity: { ...initial.identity, ...(parsed.identity || {}) },
          skills: Array.isArray(parsed.skills)
            ? parsed.skills.filter((s: any) => s && typeof s === 'object' && s.name)
            : initial.skills,
          repositories: Array.isArray(parsed.repositories)
            ? parsed.repositories.filter((r: any) => r && typeof r === 'object' && r.name)
            : initial.repositories,
          socials: Array.isArray(parsed.socials) ? parsed.socials : initial.socials,
          sections: Array.isArray(parsed.sections) ? parsed.sections : initial.sections,
        };
      }
    } catch (e) {
      console.warn('Failed to parse autosave from storage:', e);
    }
    return createInitialDemoProfile();
  }, [savedStorageSnapshot]);

  const activeProfile = customProfile || defaultProfile;

  const handleStartOnboarding = (username?: string) => {
    setOnboardingUsername(username || '');
    setView('onboarding');
  };

  const handleOnboardingComplete = (newProfile: ProfileData) => {
    setCustomProfile(newProfile);
    setView('builder');
  };

  const handleSelectTemplateFromLanding = (preset: TemplatePreset) => {
    const updated = applyTemplateToProfile(landingPreviewProfile, preset);
    setLandingPreviewProfile(updated);
    setCustomProfile(updated);
    // Smooth scroll to preview
    const el = document.getElementById('landing-live-preview');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetToLanding = () => {
    setView('landing');
  };

  if (view === 'builder') {
    return <ProfileBuilder key={activeProfile?.id || 'builder'} initialProfile={normalizeProfileData(activeProfile)} onReset={handleResetToLanding} />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-blue-600 selection:text-white flex flex-col justify-between font-sans">
      {/* Navigation Bar */}
      <nav className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-center text-cyan-400 shadow-md">
              <Zap className="w-5 h-5 fill-cyan-400/20 text-cyan-400" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-white">GitProfile</span>
              <span className="text-[10px] ml-2 px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800 font-semibold uppercase">
                Open Source
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href="#templates-gallery"
              className="text-zinc-400 hover:text-zinc-200 hidden sm:inline-block transition-colors"
            >
              Templates
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            {view === 'landing' ? (
              <button
                id="btn-nav-get-started"
                type="button"
                onClick={() => handleStartOnboarding()}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold shadow-md shadow-blue-600/20 transition-all"
              >
                Create README
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setView('landing')}
                className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
              >
                Exit Wizard
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main View Body */}
      <main className="flex-1">
        {view === 'onboarding' ? (
          <div className="py-8">
            <OnboardingWizard
              key={onboardingUsername || 'onboarding'}
              initialUsername={onboardingUsername}
              onComplete={handleOnboardingComplete}
              onCancel={() => setView('landing')}
            />
          </div>
        ) : (
          <div>
            {/* 1. Hero Section */}
            <HeroSection
              onStart={handleStartOnboarding}
              onExploreTemplates={() => {
                const el = document.getElementById('templates-gallery');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* 2. Live Interactive README Preview Showcase */}
            <section id="landing-live-preview" className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-16">
              <div className="text-center mb-6">
                <span className="text-xs uppercase tracking-wider font-bold text-blue-400">
                  Interactive Live Output
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  Preview Your Next GitHub README
                </h3>
                <p className="text-xs text-zinc-400 mt-1 max-w-lg mx-auto">
                  This live preview shows the exact Markdown and SVGs that will be rendered on your GitHub profile.
                </p>
              </div>

              <div className="h-[520px] rounded-2xl shadow-2xl border border-zinc-800">
                <ReadmePreview profile={landingPreviewProfile} />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  id="btn-landing-customize-demo"
                  type="button"
                  onClick={() => {
                    setCustomProfile(landingPreviewProfile);
                    setView('builder');
                  }}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Customize in 3-Panel Studio</span>
                </button>
              </div>
            </section>

            {/* 3. Feature Showcase */}
            <FeatureShowcase />

            {/* 4. Template Gallery */}
            <TemplateGallery onSelectTemplate={handleSelectTemplateFromLanding} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 text-center text-xs text-zinc-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-zinc-300">GitProfile Pro</span>
            <span>—</span>
            <span>Open-Source Next-Gen GitHub Profile README Builder</span>
          </div>

          <div className="flex items-center gap-4 text-zinc-400">
            <span>Built with Next.js 15, Tailwind & Gemini 3.7</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for Developers
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
