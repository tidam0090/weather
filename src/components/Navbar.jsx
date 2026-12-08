import { NavLink } from 'react-router-dom';
import { CloudSun, Moon, Sun } from 'lucide-react';

export default function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar-wrap">
      <nav className="navbar container" aria-label="Main navigation">
        <NavLink to="/" className="brand" aria-label="Atmos home"><span className="brand-icon"><CloudSun size={23} /></span><span>atmos<span className="brand-dot">.</span></span></NavLink>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Weather</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink>
        </div>
        <button className="icon-button theme-button" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  );
}
