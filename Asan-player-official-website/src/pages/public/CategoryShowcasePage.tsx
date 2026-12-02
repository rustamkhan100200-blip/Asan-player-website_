import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Info, Wifi, WifiOff } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { FeatureIcon } from '../../components/FeatureIcon';
import { usePlatform } from '../../context/PlatformContext';
import { pickLocalized } from '../../types/platform';

export type ShowcaseSlug =
  | 'video-player'
  | 'music-player'
  | 'ai-subtitles'
  | 'learning-tools'
  | 'media-studio'
  | 'privacy-security';

interface ShowcaseConfig {
  categories: string[];
  icon: string;
  titleKey: string;
  notice?: string;
  checklist: string[];
}

const SHOWCASE_MAP: Record<ShowcaseSlug, ShowcaseConfig> = {
  'video-player': {
    categories: ['video'],
    icon: 'Film',
    titleKey: 'video',
    checklist: [
      'Media3 / ExoPlayer hardware & software decoding with hardware acceleration',
      'Pitch-preserving playback speed control and frame-by-frame stepping',
      'Aspect ratio adjustment, pinch-to-zoom, video positioning, and screen rotation',
      'Edge gestures for brightness, volume, and precision timeline seeking',
      'Screenshot capture, screen lock, Night Mode, and customizable player toolbar',
      'Resume playback, Continue Watching, auto-play next, shuffle, repeat, A-B loop, and sleep timer',
      'Background playback, Audio-only playback, audio track selection, and playback queue',
    ],
  },
  'music-player': {
    categories: ['music'],
    icon: 'Music2',
    titleKey: 'music',
    checklist: [
      'Dedicated local music playback and organized music library',
      'Music playlists, playback queue, and music favorites',
      'Equalizer with built-in presets and custom frequency bands',
      'Bass Boost, Volume Boost, audio effects, and real-time audio visualizer',
      'Synchronized LRC lyrics display',
      'Background music playback, persistent mini player, and Android notification playback controls',
    ],
  },
  'ai-subtitles': {
    categories: ['ai', 'subtitles'],
    icon: 'Languages',
    titleKey: 'ai',
    notice:
      'Automatic AI subtitle generation and AI subtitle translation require an active internet connection and configured backend AI services. Subtitle Studio (SRT/VTT import & export, manual editing, sync, styling, and RTL rendering) works 100% offline.',
    checklist: [
      'Automatic subtitle generation and progressive subtitle generation during playback (Internet & AI backend required)',
      'AI-powered translation: English ↔ Dari, English ↔ Pashto, and Dari ↔ Pashto (Internet & AI backend required)',
      'Embedded subtitle track selection, SRT & VTT import, and subtitle export (Offline)',
      'Subtitle Studio: manual subtitle creation, editing, and timing synchronization (Offline)',
      'Customizable font size, text color, background color, outlines, shadows, and movable position (Offline)',
      'Full Right-to-Left (RTL) typography support for Dari and Pashto scripts (Offline)',
    ],
  },
  'learning-tools': {
    categories: ['learning'],
    icon: 'BookOpen',
    titleKey: 'learning',
    checklist: [
      'Scene Notebook with timestamp-based notes and inline note editing',
      'Export notes directly to TXT and JSON formats',
      'Smart Timeline with video chapters, bookmarks, and timeline markers',
      'Learning Mode with A-B repetition, saved learning sessions, and adjustable playback speed',
      'Local Scene Finder: offline search across subtitles and notes to jump straight to matching scenes',
    ],
  },
  'media-studio': {
    categories: ['media_studio', 'file_management'],
    icon: 'Scissors',
    titleKey: 'media_studio',
    checklist: [
      'Video to Audio conversion with M4A audio extraction processed locally on device',
      'Precision Video Trimmer with MP4 clip export—no cloud uploads required',
      'Smart Media Library with automatic local discovery, Folder Browsing, File Explorer, Grid & List views',
      'Media Inspector (codec, resolution, bitrate, audio tracks) and SHA-256 Duplicate Finder',
      'Large File Manager, Storage Overview, Recycle Bin recovery, Cache Cleaning, and local backup/restore',
    ],
  },
  'privacy-security': {
    categories: ['privacy', 'personalization'],
    icon: 'ShieldCheck',
    titleKey: 'privacy',
    notice:
      'Private Vault protects hidden personal videos with PIN, fingerprint, or compatible Android biometric authentication for private in-app playback. We do not claim disk-level file encryption unless explicitly implemented and verified.',
    checklist: [
      'Hide personal videos inside a dedicated Private Vault library',
      'PIN protection, fingerprint unlock, and compatible Android biometric authentication',
      'Private in-app video playback isolated from public playback history',
      'Local-first architecture: playback, notes, and Media Studio never require a user account',
      'Warm Cinema Dark, Light, and System themes with persistent preferences in English, Dari, and Pashto',
    ],
  },
};

export const CategoryShowcasePage: React.FC<{ slug: ShowcaseSlug }> = ({ slug }) => {
  const { locale, t, data } = usePlatform();
  const cfg = SHOWCASE_MAP[slug];
  const catMeta = t.categories[cfg.titleKey];

  const matchingFeatures = (data?.features || []).filter((f) =>
    cfg.categories.includes(f.category)
  );
  const matchingShots = (data?.screenshots || []).filter((s) =>
    cfg.categories.includes(s.category)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header Banner */}
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-10 space-y-6 shadow-[var(--surface-shadow)]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-gold)]">
              <FeatureIcon name={cfg.icon} className="w-4 h-4" />
              <span>Asan Player Module</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              {catMeta?.label}
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {catMeta?.subtitle}
            </p>
          </div>
          <DownloadButton size="md" />
        </div>

        {cfg.notice && (
          <div className="rounded-xl border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-tint)] p-4 flex items-start gap-3 text-xs sm:text-sm text-[var(--text-primary)]">
            <Info className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" />
            <p className="leading-relaxed">{cfg.notice}</p>
          </div>
        )}
      </div>

      {/* Verified Capabilities Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4 shadow-[var(--surface-shadow)]">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            Implemented Capabilities
          </h2>
          <ul className="space-y-3">
            {cfg.checklist.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                <Check className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="pt-4 border-t border-[var(--border-subtle)]">
            <Link
              to="/features"
              className="text-xs font-semibold text-[var(--accent-gold)] hover:underline"
            >
              {t.common.exploreAllFeatures} →
            </Link>
          </div>
        </div>

        {/* Live CMS Feature Cards for this module */}
        <div className="lg:col-span-7 space-y-4">
          {matchingFeatures.map((feat) => {
            const tr = feat.translations[locale] || feat.translations.en;
            const isOnline = feat.availability === 'online_ai';
            return (
              <div
                key={feat.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-3 shadow-[var(--surface-shadow)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent-gold)] flex items-center justify-center">
                      <FeatureIcon name={feat.icon} className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                      {tr?.title}
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium shrink-0 ${
                      isOnline
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
                    {isOnline ? t.common.onlineAiBadge : t.common.offlineBadge}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {tr?.detailedExplanation || tr?.shortDescription}
                </p>
                {tr?.requirementsNote && (
                  <p className="text-xs text-[var(--accent-gold)]">{tr.requirementsNote}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Related Real Screenshots if uploaded */}
      {matchingShots.length > 0 && (
        <div className="space-y-5">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            {t.home.screenshotsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {matchingShots.map((shot) => (
              <figure
                key={shot.id}
                className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              >
                <img
                  src={shot.imageUrl}
                  alt={pickLocalized(shot.caption, locale, 'Screenshot')}
                  className="w-full aspect-video object-cover bg-[#141211]"
                />
                <figcaption className="p-4 text-sm font-medium text-[var(--text-primary)]">
                  {pickLocalized(shot.caption, locale)}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
