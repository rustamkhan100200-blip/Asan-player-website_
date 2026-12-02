export type Locale = 'en' | 'fa' | 'ps';
export type ThemeMode = 'dark' | 'light';

export interface LocalizedText {
  en: string;
  fa: string;
  ps: string;
}

export interface PublicRelease {
  id: number;
  versionName: string | null;
  versionCode: number | null;
  apkSizeDisplay: string;
  apkSha256: string | null;
  apkUrl: string;
  apkFileName: string;
  minAndroidVersion: string;
  releaseDate: string | null;
  releaseNotes: LocalizedText;
  mandatory: boolean;
}

export interface FeatureTranslation {
  title: string;
  shortDescription: string;
  detailedExplanation: string;
  requirementsNote: string;
}

export interface PublicFeature {
  id: number;
  slug: string;
  category: string;
  icon: string;
  availability: 'offline' | 'online_ai' | 'hybrid';
  supportedVersion: string | null;
  isFeatured: boolean;
  sortOrder: number;
  screenshotId: number | null;
  translations: Partial<Record<Locale, FeatureTranslation>>;
}

export interface PublicScreenshot {
  id: number;
  slug: string;
  category: string;
  imageUrl: string;
  caption: LocalizedText;
  description: LocalizedText;
  sortOrder: number;
}

export interface PublicFaq {
  id: number;
  category: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface PublicBootstrapData {
  settings: Record<string, string>;
  latestRelease: PublicRelease | null;
  releases: PublicRelease[];
  features: PublicFeature[];
  screenshots: PublicScreenshot[];
  faqs: PublicFaq[];
}

export function pickLocalized(
  text: Partial<LocalizedText> | undefined,
  locale: Locale,
  fallback = ''
): string {
  if (!text) return fallback;
  const preferred = text[locale]?.trim();
  if (preferred) return preferred;
  return text.en?.trim() || text.fa?.trim() || text.ps?.trim() || fallback;
}

export function pickSetting(
  settings: Record<string, string>,
  baseKey: string,
  locale: Locale,
  fallback = ''
): string {
  const localized = settings[`${baseKey}_${locale}`]?.trim();
  if (localized) return localized;
  return settings[`${baseKey}_en`]?.trim() || settings[baseKey]?.trim() || fallback;
}

export function formatLocalizedDate(isoDate: string | null | undefined, locale: Locale): string {
  if (!isoDate) return '';
  try {
    const dt = new Date(isoDate);
    if (Number.isNaN(dt.getTime())) return '';
    const intlLocale = locale === 'fa' ? 'fa-AF' : locale === 'ps' ? 'ps-AF' : 'en-US';
    return new Intl.DateTimeFormat(intlLocale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(dt);
  } catch {
    return isoDate.slice(0, 10);
  }
}
