import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './Landing.jsx';
import MintPage from './MintPage.jsx';
import TargetCursor from './components/TargetCursor.jsx';  // 👈 Import it

export default function App() {
  return (
    <BrowserRouter>
      {/* 👇 Custom animated cursor always active, but only lights up on .cursor-target */}
      <TargetCursor spinDuration={2} hideDefaultCursor={true} />

      <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/mint" element={<MintPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}