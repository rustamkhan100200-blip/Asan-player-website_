import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PublicLayout } from './components/PublicLayout';
import { PlatformProvider } from './context/PlatformContext';
import { CategoryShowcasePage } from './pages/public/CategoryShowcasePage';
import { DownloadsPage } from './pages/public/DownloadsPage';
import { FaqPage, LegalPage, SupportPage } from './pages/public/FaqSupportLegalPages';
import { FeaturesExplorerPage } from './pages/public/FeaturesExplorerPage';
import { HomePage } from './pages/public/HomePage';
import { ReleaseHistoryPage } from './pages/public/ReleaseHistoryPage';
import { ScreenshotsPage } from './pages/public/ScreenshotsPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <PlatformProvider>
        <ScrollToTop />
        <Routes>
          {/* Static Public Website (15 Routes) */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesExplorerPage />} />
            <Route path="/video-player" element={<CategoryShowcasePage slug="video-player" />} />
            <Route path="/music-player" element={<CategoryShowcasePage slug="music-player" />} />
            <Route path="/ai-subtitles" element={<CategoryShowcasePage slug="ai-subtitles" />} />
            <Route path="/learning-tools" element={<CategoryShowcasePage slug="learning-tools" />} />
            <Route path="/media-studio" element={<CategoryShowcasePage slug="media-studio" />} />
            <Route path="/privacy-security" element={<CategoryShowcasePage slug="privacy-security" />} />
            <Route path="/screenshots" element={<ScreenshotsPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/releases" element={<ReleaseHistoryPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/privacy" element={<LegalPage mode="privacy" />} />
            <Route path="/terms" element={<LegalPage mode="terms" />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PlatformProvider>
    </BrowserRouter>
  );
}

export default App;
