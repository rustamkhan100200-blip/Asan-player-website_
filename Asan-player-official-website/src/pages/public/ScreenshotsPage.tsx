import React, { useMemo, useState } from 'react';
import { Image as ImageIcon, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { pickLocalized, type PublicScreenshot } from '../../types/platform';

export const ScreenshotsPage: React.FC = () => {
  const { locale, t, data } = usePlatform();
  const [category, setCategory] = useState<string>('all');
  const [activeShot, setActiveShot] = useState<PublicScreenshot | null>(null);

  const screenshots = data?.screenshots || [];
  const filtered = useMemo(
    () =>
      category === 'all'
        ? screenshots
        : screenshots.filter((s) => s.category === category),
    [screenshots, category]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold)]">
          Asan Player · Gallery
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {t.home.screenshotsTitle}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Real Android device captures managed directly from the Asan Player Admin Console. We never publish fabricated mock screenshots.
        </p>
      </div>

      {screenshots.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
              category === 'all'
                ? 'bg-[#D7A96B] text-[#1C1A19] border-[#D7A96B]'
                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.common.allCategories}
          </button>
          {Object.entries(t.categories).map(([key, meta]) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                category === key
                  ? 'bg-[#D7A96B] text-[#1C1A19] border-[#D7A96B]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              {meta.label}
            </button>
          ))}
        </div>
      )}

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((shot) => (
            <figure
              key={shot.id}
              onClick={() => setActiveShot(shot)}
              className="group rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--surface-shadow)] hover:border-[var(--accent-gold)] cursor-pointer transition-all"
            >
              <img
                src={shot.imageUrl}
                alt={pickLocalized(shot.caption, locale, 'Asan Player Screenshot')}
                className="w-full aspect-video object-cover bg-[#141211]"
              />
              <figcaption className="p-4 space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-gold)]">
                  {t.categories[shot.category]?.label || shot.category}
                </div>
                <div className="font-semibold text-sm text-[var(--text-primary)]">
                  {pickLocalized(shot.caption, locale, shot.slug)}
                </div>
                {pickLocalized(shot.description, locale) && (
                  <p className="text-xs text-[var(--text-secondary)]">
                    {pickLocalized(shot.description, locale)}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] p-14 text-center space-y-3 shadow-[var(--surface-shadow)]">
          <ImageIcon className="w-10 h-10 text-[var(--accent-gold)] mx-auto opacity-85" />
          <p className="text-sm text-[var(--text-secondary)] max-w-xl mx-auto">
            {t.home.screenshotsEmpty}
          </p>
        </div>
      )}

      {activeShot && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveShot(null)}
        >
          <div
            className="max-w-4xl w-full rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border-subtle)]">
              <div className="font-semibold text-sm text-[var(--text-primary)]">
                {pickLocalized(activeShot.caption, locale, 'Screenshot')}
              </div>
              <button
                type="button"
                onClick={() => setActiveShot(null)}
                className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={activeShot.imageUrl}
              alt={pickLocalized(activeShot.caption, locale, 'Screenshot')}
              className="w-full max-h-[75vh] object-contain bg-[#100E0D]"
            />
            {pickLocalized(activeShot.description, locale) && (
              <div className="p-4 text-sm text-[var(--text-secondary)]">
                {pickLocalized(activeShot.description, locale)}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
