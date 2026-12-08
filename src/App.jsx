import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

function readPreference(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? fallback : saved;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [unit, setUnit] = useState(() => readPreference('atmos-unit', 'celsius'));
  const [theme, setTheme] = useState(() => readPreference('atmos-theme', 'light'));

  useEffect(() => {
    try { localStorage.setItem('atmos-unit', unit); } catch { /* Storage may be unavailable. */ }
  }, [unit]);

  useEffect(() => {
    try { localStorage.setItem('atmos-theme', theme); } catch { /* Storage may be unavailable. */ }
    document.documentElement.dataset.theme = theme;

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#101827' : '#f3f6fc');
  }, [theme]);

  return (
    <div className="app-shell">
      <Navbar theme={theme} onToggleTheme={() => setTheme(value => value === 'dark' ? 'light' : 'dark')} />
      <main className="page-wrap">
        <Routes>
          <Route path="/" element={<Home unit={unit} onUnitChange={setUnit} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div className="panel not-found"><h1>Page not found</h1><p>That page doesn't exist.</p></div>} />
        </Routes>
      </main>
      <footer className="footer">Atmos Weather <span>·</span> Live conditions, wherever you are.</footer>
    </div>
  );
}
