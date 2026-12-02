import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  ChevronDown,
  Download,
  Mail,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { BRAND_LOGO_MAIN, WHATSAPP_SUPPORT_URL } from '../config/appConfig';
import { usePlatform } from '../context/PlatformContext';
import { pickSetting } from '../types/platform';
import { LanguageDropdown } from './LanguageDropdown';

export const PublicLayout: React.FC = () => {
  const { locale, theme, toggleTheme, t, data } = usePlatform();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modulesMenuOpen, setModulesMenuOpen] = useState(false);

  const announcement = data ? pickSetting(data.settings, 'announcement', locale, '') : '';
  const supportEmail = data?.settings?.support_email || 'asanplayer@gmail.com';

  const moduleLinks = [
    { to: '/features', label: t.nav.features },
    { to: '/video-player', label: t.nav.videoPlayer },
    { to: '/music-player', label: t.nav.musicPlayer },
    { to: '/ai-subtitles', label: t.nav.aiSubtitles },
    { to: '/learning-tools', label: t.nav.learningTools },
    { to: '/media-studio', label: t.nav.mediaStudio },
    { to: '/privacy-security', label: t.nav.privacySecurity },
  ];

  const primaryLinks = [
    { to: '/downloads', label: t.nav.downloads },
    { to: '/releases', label: t.nav.releases },
    { to: '/screenshots', label: t.nav.screenshots },
    { to: '/support', label: t.nav.support },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      {/* Optional CMS Announcement Strip */}
      {announcement && (
        <div className="bg-[#D7A96B] text-[#1C1A19] text-xs sm:text-sm font-medium py-2 px-4 text-center">
          <div className="max-w-7xl mx-auto">{announcement}</div>
        </div>
      )}

      {/* Clean Single-Row 3-Zone Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Glossy Gold Logo + Single-Line Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group">
            <img
              src={BRAND_LOGO_MAIN}
              alt="Asan Player Logo"
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-xl object-contain shadow-sm"
            />
            <span className="font-display font-bold text-lg tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">
              Asan Player
            </span>
          </Link>

          {/* Zone 2: Clean 5-Item Single-Line Navigation */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Primary Navigation"
          >
            {/* Organized Features / Modules Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setModulesMenuOpen(true)}
              onMouseLeave={() => setModulesMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setModulesMenuOpen((v) => !v)}
                aria-expanded={modulesMenuOpen}
                className="inline-flex items-center gap-1 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.nav.features}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    modulesMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {modulesMenuOpen && (
                <div className="absolute start-0 top-full pt-1.5 z-50 w-56">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl py-1.5">
                    {moduleLinks.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setModulesMenuOpen(false)}
                        className={({ isActive }) =>
                          `block px-4 py-2 text-sm transition-colors ${
                            isActive
                              ? 'bg-[var(--accent-gold-tint)] text-[var(--accent-gold)] font-semibold'
                              : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {primaryLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-[var(--accent-gold)] border-[var(--accent-gold)]'
                      : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Language Dropdown + Theme Switch + Primary Download CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <LanguageDropdown />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.common.lightMode : t.common.darkMode}
              title={theme === 'dark' ? t.common.lightMode : t.common.darkMode}
              className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              to="/downloads"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#D7A96B] hover:bg-[#E4B97E] text-[#1C1A19] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.nav.downloadCta}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Organized Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-5 space-y-5 shadow-lg">
            <div>
              <div className="text-[11px] font-semibold text-[var(--accent-gold)] mb-2 px-2">
                {t.nav.features}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {moduleLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `px-3 py-2.5 rounded-lg text-sm font-medium ${
                        isActive
                          ? 'bg-[var(--accent-gold-tint)] text-[var(--accent-gold)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-4">
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { to: '/', label: t.nav.home },
                  ...primaryLinks,
                  { to: '/faq', label: t.nav.faq },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `px-3 py-2.5 rounded-lg text-sm font-medium ${
                        isActive
                          ? 'bg-[var(--accent-gold-tint)] text-[var(--accent-gold)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <Link
              to="/downloads"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#D7A96B] hover:bg-[#E4B97E] text-[#1C1A19] text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              <span>{t.common.downloadForAndroid}</span>
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Structured Footer */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] mt-20 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand Column */}
            <div className="space-y-4">
              <Link to="/" className="flex items-center gap-2.5">
                <img
                  src={BRAND_LOGO_MAIN}
                  alt="Asan Player"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-contain"
                />
                <div>
                  <div className="font-display font-bold text-base text-[var(--text-primary)]">
                    Asan Player
                  </div>
                  <div className="text-xs font-medium text-[var(--accent-gold)]">
                    {data
                      ? pickSetting(
                          data.settings,
                          'tagline',
                          locale,
                          'Play. Translate. Learn. Create. Organize.'
                        )
                      : 'Play. Translate. Learn. Create. Organize.'}
                  </div>
                </div>
              </Link>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {data
                  ? pickSetting(
                      data.settings,
                      'description',
                      locale,
                      'Official Android media playback, AI subtitle translation, smart learning tools, and local Media Studio platform.'
                    )
                  : ''}
              </p>
            </div>

            {/* Product Modules */}
            <div>
              <h3 className="text-xs font-semibold text-[var(--text-primary)] mb-3.5">
                {t.nav.features}
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li>
                  <Link to="/video-player" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.videoPlayer}
                  </Link>
                </li>
                <li>
                  <Link to="/music-player" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.musicPlayer}
                  </Link>
                </li>
                <li>
                  <Link to="/ai-subtitles" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.aiSubtitles}
                  </Link>
                </li>
                <li>
                  <Link to="/learning-tools" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.learningTools}
                  </Link>
                </li>
                <li>
                  <Link to="/media-studio" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.mediaStudio}
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-security" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.privacySecurity}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Distribution & Help */}
            <div>
              <h3 className="text-xs font-semibold text-[var(--text-primary)] mb-3.5">
                {t.nav.downloads}
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <li>
                  <Link to="/downloads" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.downloads}
                  </Link>
                </li>
                <li>
                  <Link to="/releases" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.releases}
                  </Link>
                </li>
                <li>
                  <Link to="/screenshots" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.screenshots}
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.faq}
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.privacyPolicy}
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-[var(--accent-gold)] transition-colors">
                    {t.nav.termsOfService}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support & Contact */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-semibold text-[var(--text-primary)]">
                {t.nav.support}
              </h3>
              <div className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                <a
                  href={`mailto:${supportEmail}`}
                  className="flex items-center gap-2 hover:text-[var(--accent-gold)] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                  <span>{supportEmail}</span>
                </a>
                <a
                  href={WHATSAPP_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[var(--accent-gold)] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                  <span>WhatsApp Support</span>
                </a>
                <Link
                  to="/support"
                  className="inline-block text-xs font-semibold text-[var(--accent-gold)] hover:underline pt-1"
                >
                  {t.nav.support} →
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
            <p>© {new Date().getFullYear()} Asan Player. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="hover:text-[var(--text-primary)]">
                {t.nav.privacyPolicy}
              </Link>
              <Link to="/terms" className="hover:text-[var(--text-primary)]">
                {t.nav.termsOfService}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
