import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';

const COMMANDS = [
  { label: 'Go to Home', path: '/' },
  { label: 'Go to About', path: '/about' },
  { label: 'Go to Skills', path: '/skills' },
  { label: 'Go to Experience', path: '/experience' },
  { label: 'Go to Projects', path: '/projects' },
  // { label: 'Go to Certifications', path: '/certifications' },
  { label: 'Go to Resume', path: '/resume' },
  { label: 'Go to Contact', path: '/contact' },
];

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const filtered = COMMANDS.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 backdrop-blur-sm pt-32 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg card-surface overflow-hidden"
          >
            <div className="flex items-center gap-2 border-b border-edge px-4 py-3">
              <Search size={16} className="text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="w-full bg-transparent font-mono text-sm text-ink outline-none placeholder:text-muted"
              />
              <kbd className="font-mono text-[10px] text-muted border border-edge rounded px-1.5 py-0.5">ESC</kbd>
            </div>
            <ul className="max-h-72 overflow-y-auto py-2">
              {filtered.length === 0 && (
                <li className="px-4 py-3 font-mono text-sm text-muted">No matching commands.</li>
              )}
              {filtered.map((c) => (
                <li key={c.path}>
                  <button
                    onClick={() => {
                      navigate(c.path);
                      onClose();
                    }}
                    className="focus-ring flex w-full items-center gap-2 px-4 py-2.5 text-left font-mono text-sm text-ink hover:bg-amber/10 hover:text-amber transition-colors"
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
