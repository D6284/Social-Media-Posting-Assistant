
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Sermons from './pages/Sermons';
import Giving from './pages/Giving';
import Prayer from './pages/Prayer';
import { Language } from './types';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');

  return (
    <Router>
      <Layout lang={lang} setLang={setLang}>
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/sermons" element={<Sermons lang={lang} />} />
          <Route path="/giving" element={<Giving lang={lang} />} />
          <Route path="/prayer" element={<Prayer lang={lang} />} />
          {/* Fallback for components not fully implemented but requested in requirements */}
          <Route path="/about" element={<PagePlaceholder title="About Us" />} />
          <Route path="/services" element={<PagePlaceholder title="Services & Events" />} />
          <Route path="/membership" element={<PagePlaceholder title="Member Dashboard" />} />
          <Route path="/contact" element={<PagePlaceholder title="Contact Us" />} />
          <Route path="/live" element={<PagePlaceholder title="Live Stream" isLive />} />
        </Routes>
      </Layout>
    </Router>
  );
};

// Simple placeholder for pages not fully built out in the demo
const PagePlaceholder = ({ title, isLive }: { title: string, isLive?: boolean }) => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-20">
    <div className="max-w-4xl w-full bg-white p-12 rounded-3xl shadow-xl text-center">
      <h1 className="text-4xl font-bold text-slate-900 mb-6">{title}</h1>
      <p className="text-xl text-slate-600 mb-8">
        {isLive 
          ? "Our live broadcast starts every Sunday at 8:00 AM. We are excited to worship with you online!" 
          : "This section is currently being updated with fresh content for our community. Please check back shortly."}
      </p>
      {isLive && (
        <div className="aspect-video bg-slate-900 rounded-2xl flex items-center justify-center overflow-hidden border-4 border-slate-800">
           <div className="text-white text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <span className="sr-only">Play</span>
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <p className="font-bold uppercase tracking-widest text-sm">Streaming Offline</p>
              <p className="text-xs text-slate-400 mt-2">Check our service schedule for broadcast times</p>
           </div>
        </div>
      )}
      {!isLive && <div className="w-24 h-1 bg-church-gold mx-auto rounded-full"></div>}
    </div>
  </div>
);

export default App;
