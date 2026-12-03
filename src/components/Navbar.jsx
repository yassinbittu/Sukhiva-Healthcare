import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { nav } from '../config/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="header">
      <div className="wrap nav">
        <Link to="/" className="brand" aria-label="Sukhiva Healthcare, home"><img src="/images/logo.png" alt="Sukhiva Healthcare" width="110" height="54" /></Link>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? <X size={26} /> : <Menu size={26} />}</button>
        <nav id="menu" className={`menu ${open ? 'open' : ''}`} aria-label="Main">
          {nav.map((n) => <NavLink key={n.to} to={n.to} className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setOpen(false)}>{n.label}</NavLink>)}
        </nav>
      </div>
    </header>
  );
}
