import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Command } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const NAV = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  // { label: 'Certifications', path: '/certifications' },
  { label: 'Resume', path: '/resume' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-base/80 backdrop-blur-md border-b border-edge' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between">
        <NavLink to="/" className="font-display text-lg font-semibold tracking-tight text-ink focus-ring rounded">
          <span className="text-amber">&#123;</span> BuildWithAshok <span className="text-amber">&#125;</span>
        </NavLink>

        <div className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `focus-ring rounded-md px-3 py-2 font-mono text-xs uppercase tracking-wide transition-colors ${
                  isActive ? 'text-amber' : 'text-muted hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPalette}
            className="focus-ring hidden sm:flex items-center gap-1.5 rounded-md border border-edge px-3 py-1.5 font-mono text-xs text-muted hover:text-ink hover:border-amber transition-colors"
            aria-label="Open command palette"
          >
            <Command size={13} /> K
          </button>
          <button
            onClick={toggle}
            aria-label="Toggle color theme"
            className="focus-ring rounded-md border border-edge p-2 text-muted hover:text-amber hover:border-amber transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="focus-ring lg:hidden rounded-md border border-edge p-2 text-ink"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-b border-edge bg-base"
          >
            <div className="container-x flex flex-col py-4">
              {NAV.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `focus-ring rounded-md px-2 py-3 font-mono text-sm ${isActive ? 'text-amber' : 'text-muted'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
