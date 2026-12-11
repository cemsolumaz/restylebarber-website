import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AssetRegistryPage } from './pages/AssetRegistryPage';
import { CutsPage } from './pages/CutsPage';
import { HomePage } from './pages/HomePage';
import { LookbookPage } from './pages/LookbookPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { StyleDetailPage } from './pages/StyleDetailPage';
import { VisitPage } from './pages/VisitPage';

export const AppRoutes: React.FC<{ devOverlay?: boolean }> = ({ devOverlay = false }) => (
  <Routes>
    <Route path="/" element={<HomePage devOverlay={devOverlay} />} />
    <Route path="/cuts" element={<CutsPage devOverlay={devOverlay} />} />
    <Route path="/lookbook" element={<LookbookPage devOverlay={devOverlay} />} />
    <Route path="/lookbook/:style" element={<StyleDetailPage devOverlay={devOverlay} />} />
    <Route path="/visit" element={<VisitPage devOverlay={devOverlay} />} />
    {import.meta.env.DEV && <Route path="/asset-registry" element={<AssetRegistryPage />} />}
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export const App: React.FC = () => {
  const [devOverlay, setDevOverlay] = useState(false);

  // Shift+I toggles dev asset overlay outside editable fields
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) {
          return;
        }
      }
      if (e.shiftKey && e.key.toLowerCase() === 'i') {
        e.preventDefault();
        setDevOverlay((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <BrowserRouter>
      <AppRoutes devOverlay={devOverlay} />
    </BrowserRouter>
  );
};
