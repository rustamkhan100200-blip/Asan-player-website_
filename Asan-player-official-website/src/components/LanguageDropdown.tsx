import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { Locale } from '../types/platform';

interface LanguageOption {
  code: Locale;
  nativeLabel: string;
  shortLabel: string;
  scriptHint: string;
}

const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN', scriptHint: 'LTR' },
  { code: 'fa', nativeLabel: 'دری (Dari)', shortLabel: 'دری', scriptHint: 'RTL' },
  { code: 'ps', nativeLabel: 'پښتو (Pashto)', shortLabel: 'پښتو', scriptHint: 'RTL' },
];

export const LanguageDropdown: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { locale, setLocale } = usePlatform();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = LANGUAGE_OPTIONS.find((opt) => opt.code === locale) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select Language"
        className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Globe className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" />
        <span>{compact ? current.shortLabel : current.nativeLabel.split(' ')[0]}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[var(--text-secondary)] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Languages"
          className="absolute end-0 mt-2 w-48 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl py-1.5 z-50"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = opt.code === locale;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLocale(opt.code);
                  setOpen(false);
                }}
                className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-start text-xs transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-gold-tint)] text-[var(--accent-gold)] font-semibold'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-[13px]">{opt.nativeLabel}</span>
                  <span className="text-[10px] text-[var(--text-secondary)] font-mono">
                    {opt.code.toUpperCase()} · {opt.scriptHint}
                  </span>
                </div>
                {active && <Check className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
