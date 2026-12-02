import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { BRAND_LOGO_MAIN } from '../../config/appConfig';
import { DownloadButton } from '../../components/DownloadButton';
import { FeatureIcon } from '../../components/FeatureIcon';
import { InteractiveDevicePreview } from '../../components/InteractiveDevicePreview';
import { usePlatform } from '../../context/PlatformContext';
import { formatLocalizedDate, pickLocalized, pickSetting } from '../../types/platform';

const CATEGORY_LINKS = [
  { key: 'video', to: '/video-player', icon: 'Film', span: 'lg:col-span-2' },
  { key: 'ai', to: '/ai-subtitles', icon: 'Languages', span: 'lg:col-span-1' },
  { key: 'music', to: '/music-player', icon: 'Music2', span: 'lg:col-span-1' },
  { key: 'learning', to: '/learning-tools', icon: 'BookOpen', span: 'lg:col-span-1' },
  { key: 'media_studio', to: '/media-studio', icon: 'Scissors', span: 'lg:col-span-1' },
  { key: 'privacy', to: '/privacy-security', icon: 'ShieldCheck', span: 'lg:col-span-3' },
];

export const HomePage: React.FC = () => {
  const { locale, t, data } = usePlatform();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);

  const settings = data?.settings || {};
  const latest = data?.latestRelease || null;
  const features = data?.features || [];
  const screenshots = data?.screenshots || [];
  const faqs = data?.faqs || [];

  const headline = pickSetting(settings, 'headline', locale, 'More Than a Media Player.');
  const tagline = pickSetting(
    settings,
    'tagline',
    locale,
    'Play. Translate. Learn. Create. Organize.'
  );
  const description = pickSetting(
    settings,
    'description',
    locale,
    'Hardware-accelerated Android video & music playback, AI subtitle translation for English, Dari, and Pashto, smart learning tools, local Media Studio utilities, and a Private Vault.'
  );

  const filteredPreviewFeatures = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? features
        : features.filter((f) => f.category === selectedCategory);
    return base.slice(0, 6);
  }, [features, selectedCategory]);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_rgba(215,169,107,0.14),_transparent_58%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3.5">
                <img
                  src={BRAND_LOGO_MAIN}
                  alt="Asan Player Official Logo"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-contain shadow-sm border border-[var(--border-subtle)] bg-[#1C1A19] p-1 shrink-0"
                />
                <div>
                  <p className="text-xs font-semibold text-[var(--accent-gold)]">
                    {t.home.eyebrow}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                    {tagline}
                  </p>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.08]">
                {headline}
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                {description}
              </p>

              {/* CTA Row */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <DownloadButton release={latest} size="lg" />
                <Link
                  to="/features"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-sm sm:text-base font-semibold text-[var(--text-primary)] transition-colors"
                >
                  <span>{t.common.exploreAllFeatures}</span>
                  <ArrowRight className="w-4 h-4 text-[var(--accent-gold)] rtl:rotate-180" />
                </Link>
              </div>

              {/* Latest Release Verified Metadata Strip */}
              <div className="pt-4">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--surface-shadow)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[var(--border-subtle)] text-xs">
                    <span className="font-semibold text-[var(--accent-gold)]">
                      {t.home.latestReleaseLabel}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {latest?.versionName
                        ? t.common.verifiedRelease
                        : t.common.externalSource}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-xs text-[var(--text-secondary)]">{t.common.size}</div>
                      <div className="font-semibold text-[var(--text-primary)] font-mono tabular-nums mt-0.5">
                        {latest?.apkSizeDisplay || '~21.4 MB'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {t.common.minAndroid}
                      </div>
                      <div className="font-semibold text-[var(--text-primary)] mt-0.5">
                        {latest?.minAndroidVersion || 'Android 7.0+'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--text-secondary)]">{t.common.version}</div>
                      <div className="font-semibold text-[var(--text-primary)] font-mono mt-0.5">
                        {latest?.versionName ? `v${latest.versionName}` : 'Android APK'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {t.common.releaseDate}
                      </div>
                      <div className="font-semibold text-[var(--accent-gold)] font-mono tabular-nums mt-0.5">
                        {latest?.releaseDate
                          ? formatLocalizedDate(latest.releaseDate, locale)
                          : t.common.directDownloadLabel}
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] mt-3.5">
                    {t.common.noAccountRequired}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Interactive Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <InteractiveDevicePreview />
            </div>
          </div>
        </div>
      </section>

      {/* CORE MODULES SHOWCASE (ASYMMETRIC BENTO HIERARCHY) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-3xl mb-10 space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            {t.home.highlightsTitle}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {t.home.highlightsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORY_LINKS.map((cat, idx) => {
            const meta = t.categories[cat.key];
            return (
              <Link
                key={cat.key}
                to={cat.to}
                className={`group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-6 transition-all flex flex-col justify-between shadow-[var(--surface-shadow)] ${cat.span}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[var(--accent-gold-tint)] border border-[var(--accent-gold)]/25 text-[var(--accent-gold)] flex items-center justify-center">
                      <FeatureIcon name={cat.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono tabular-nums text-[var(--text-secondary)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">
                    {meta?.label}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                    {meta?.subtitle}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-semibold text-[var(--accent-gold)]">
                  <span>{t.common.learnMore}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE FEATURE EXPLORER PREVIEW */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {t.home.explorerPreviewTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                {t.home.explorerPreviewSubtitle}
              </p>
            </div>
            <Link
              to="/features"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-gold)] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{t.common.exploreAllFeatures}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#D7A96B] text-[#1C1A19] border-[#D7A96B]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.common.allCategories}
            </button>
            {Object.entries(t.categories).map(([key, val]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedCategory(key)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === key
                    ? 'bg-[#D7A96B] text-[#1C1A19] border-[#D7A96B]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {val.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPreviewFeatures.map((feat) => {
              const tr = feat.translations[locale] || feat.translations.en;
              const isOnline = feat.availability === 'online_ai';
              return (
                <div
                  key={feat.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between gap-4 shadow-[var(--surface-shadow)]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent-gold)] flex items-center justify-center shrink-0">
                        <FeatureIcon name={feat.icon} className="w-5 h-5" />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                          isOnline
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {isOnline ? (
                          <Wifi className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <WifiOff className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{isOnline ? t.common.onlineAiBadge : t.common.offlineBadge}</span>
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                      {tr?.title || feat.slug}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {tr?.shortDescription}
                    </p>
                  </div>
                  {tr?.requirementsNote && (
                    <p className="text-xs text-[var(--accent-gold)] border-t border-[var(--border-subtle)] pt-3">
                      {tr.requirementsNote}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REAL SCREENSHOTS GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {t.home.screenshotsTitle}
          </h2>
          <Link
            to="/screenshots"
            className="text-sm font-semibold text-[var(--accent-gold)] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>{t.nav.screenshots}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>

        {screenshots.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {screenshots.slice(0, 6).map((shot) => (
              <figure
                key={shot.id}
                className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--surface-shadow)]"
              >
                <img
                  src={shot.imageUrl}
                  alt={pickLocalized(shot.caption, locale, 'Asan Player Screenshot')}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-video object-cover bg-[#141211]"
                />
                <figcaption className="p-4">
                  <div className="font-semibold text-sm text-[var(--text-primary)]">
                    {pickLocalized(shot.caption, locale, shot.category)}
                  </div>
                  {pickLocalized(shot.description, locale) && (
                    <p className="text-xs text-[var(--text-secondary)] mt-1">
                      {pickLocalized(shot.description, locale)}
                    </p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center space-y-3">
            <ImageIcon className="w-9 h-9 text-[var(--accent-gold)] mx-auto opacity-85" />
            <p className="text-sm text-[var(--text-secondary)] max-w-xl mx-auto">
              {t.home.screenshotsEmpty}
            </p>
          </div>
        )}
      </section>

      {/* DIRECT DOWNLOAD & SAFE UPGRADE INSTRUCTIONS */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-gold)]">
                <ShieldCheck className="w-4 h-4" />
                <span>{t.downloads.safeUpgradeTitle}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {t.home.installTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {pickSetting(settings, 'install_notes', locale, t.downloads.safeUpgradeBody)}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <DownloadButton release={latest} size="md" />
                <Link
                  to="/releases"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors"
                >
                  <Layers className="w-4 h-4 text-[var(--accent-gold)]" />
                  <span>{t.common.viewReleaseHistory}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.downloads.steps.map((step, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2 shadow-[var(--surface-shadow)]"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                    <span>{step.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      {faqs.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {t.home.faqTitle}
            </h2>
            <Link
              to="/faq"
              className="text-sm font-semibold text-[var(--accent-gold)] hover:underline whitespace-nowrap"
            >
              {t.nav.faq} →
            </Link>
          </div>
          <div className="space-y-3">
            {faqs.slice(0, 5).map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start font-semibold text-sm sm:text-base text-[var(--text-primary)] cursor-pointer"
                  >
                    <span>{pickLocalized(item.question, locale)}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--accent-gold)] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3">
                      {pickLocalized(item.answer, locale)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
