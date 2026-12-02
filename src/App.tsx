import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider, useStore } from './store';
import { BottomNav, Toaster } from './components/ui';
import { LanguagePick, Login } from './pages/Auth';
import Home from './pages/Home';
import Services from './pages/Services';
import Card from './pages/Card';
import Wallet from './pages/Wallet';
import Profile from './pages/Profile';
import Passport from './pages/Passport';
import Discounts from './pages/Discounts';
import Jobs from './pages/Jobs';
import { Faq, Guide } from './pages/Guide';
import { Digital, Support } from './pages/Digital';
import Admin from './pages/Admin';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Shell() {
  const { user, langChosen, lang } = useStore();
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = lang === 'ps' ? 'ps' : lang === 'prs' ? 'fa-AF' : 'fa';
  }, [lang]);

  // The management dashboard is reachable without signing in, so it can be demoed on its own.
  if (pathname === '/admin') return <Admin />;
  if (!langChosen) return <LanguagePick />;
  if (!user) return <Login />;

  return (
    <div className="app">
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/card" element={<Card />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/passport" element={<Passport />} />
          <Route path="/discounts" element={<Discounts />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/digital" element={<Digital />} />
          <Route path="/support" element={<Support />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <ScrollTop />
        <Shell />
        <Toaster />
      </HashRouter>
    </StoreProvider>
  );
}
