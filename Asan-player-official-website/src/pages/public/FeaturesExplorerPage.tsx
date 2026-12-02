import React, { useMemo, useState } from 'react';
import { Search, Wifi, WifiOff, X, CheckCircle2 } from 'lucide-react';
import { FeatureIcon } from '../../components/FeatureIcon';
import { usePlatform } from '../../context/PlatformContext';
import type { PublicFeature } from '../../types/platform';

export const FeaturesExplorerPage: React.FC = () => {
  const { locale, t, data } = usePlatform();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [availability, setAvailability] = useState<'all' | 'offline' | 'online_ai'>('all');
  const [selectedFeature, setSelectedFeature] = useState<PublicFeature | null>(null);

  const features = data?.features || [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return features.filter((f) => {
      if (category !== 'all' && f.category !== category) return false;
      if (availability !== 'all' && f.availability !== availability) return false;
      if (!q) return true;
      const tr = f.translations[locale] || f.translations.en;
      return (
        (tr?.title || '').toLowerCase().includes(q) ||
        (tr?.shortDescription || '').toLowerCase().includes(q) ||
        (tr?.detailedExplanation || '').toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
      );
    });
  }, [features, query, category, availability, locale]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D7A96B]">
          Asan Player · {t.nav.features}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {t.home.explorerPreviewTitle}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {t.home.highlightsSubtitle}
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.common.searchFeatures}
              className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[#D7A96B]"
            />
          </div>
          <div className="flex items-center gap-2">
            {(
              [
                { id: 'all', label: t.common.allCategories },
                { id: 'offline', label: t.common.offlineBadge },
                { id: 'online_ai', label: t.common.onlineAiBadge },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAvailability(opt.id)}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  availability === opt.id
                    ? 'bg-[#D7A96B] text-[#1C1A19] border-[#D7A96B]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              category === 'all'
                ? 'bg-[#D7A96B]/20 text-[#D7A96B] border-[#D7A96B]/60'
                : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.common.allCategories} ({features.length})
          </button>
          {Object.entries(t.categories).map(([key, meta]) => {
            const countInCat = features.filter((f) => f.category === key).length;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  category === key
                    ? 'bg-[#D7A96B]/20 text-[#D7A96B] border-[#D7A96B]/60'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {meta.label} ({countInCat})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((feat) => {
          const tr = feat.translations[locale] || feat.translations.en;
          const isOnline = feat.availability === 'online_ai';
          return (
            <article
              key={feat.id}
              onClick={() => setSelectedFeature(feat)}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#D7A96B]/60 p-6 flex flex-col justify-between gap-4 cursor-pointer transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[#D7A96B] flex items-center justify-center shrink-0">
                    <FeatureIcon name={feat.icon} className="w-5 h-5" />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      isOnline
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
                    {isOnline ? t.common.onlineAiBadge : t.common.offlineBadge}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[var(--accent-gold)]">
                  {t.categories[feat.category]?.label || feat.category}
                </div>
                <h2 className="font-display font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">
                  {tr?.title || feat.slug}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {tr?.shortDescription}
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>{feat.supportedVersion || 'Current Android APK'}</span>
                <span className="font-semibold text-[var(--accent-gold)]">
                  {t.common.learnMore} →
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Feature Detail Modal */}
      {selectedFeature && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedFeature(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-gold-tint)] border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] flex items-center justify-center">
                  <FeatureIcon name={selectedFeature.icon} className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[var(--accent-gold)]">
                    {t.categories[selectedFeature.category]?.label || selectedFeature.category}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {(selectedFeature.translations[locale] || selectedFeature.translations.en)?.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              {(selectedFeature.translations[locale] || selectedFeature.translations.en)
                ?.detailedExplanation ||
                (selectedFeature.translations[locale] || selectedFeature.translations.en)
                  ?.shortDescription}
            </p>

            {(selectedFeature.translations[locale] || selectedFeature.translations.en)
              ?.requirementsNote && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-300">
                {(selectedFeature.translations[locale] || selectedFeature.translations.en)
                  ?.requirementsNote}
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-gold)]" />
                {selectedFeature.supportedVersion || 'Current Android APK'}
              </span>
              <span className="font-semibold text-[var(--text-primary)]">
                {selectedFeature.availability === 'online_ai'
                  ? t.common.onlineAiBadge
                  : t.common.offlineBadge}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
