import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AssetRegistryPage } from './pages/AssetRegistryPage';
import { BookPage } from './pages/BookPage';
import { CutsPage } from './pages/CutsPage';
import { HomePage } from './pages/HomePage';
import { LookbookPage } from './pages/LookbookPage';
import { StaffPage } from './pages/StaffPage';
import { StyleDetailPage } from './pages/StyleDetailPage';
import { VisitPage } from './pages/VisitPage';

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
      <Routes>
        <Route path="/" element={<HomePage devOverlay={devOverlay} />} />
        <Route path="/cuts" element={<CutsPage devOverlay={devOverlay} />} />
        <Route path="/lookbook" element={<LookbookPage devOverlay={devOverlay} />} />
        <Route path="/lookbook/:style" element={<StyleDetailPage devOverlay={devOverlay} />} />
        <Route path="/book" element={<BookPage devOverlay={devOverlay} />} />
        <Route path="/visit" element={<VisitPage devOverlay={devOverlay} />} />
        <Route path="/staff" element={<StaffPage />} />
        {import.meta.env.DEV && <Route path="/asset-registry" element={<AssetRegistryPage />} />}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
