import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINES = ['booting portfolio...', 'connecting to database... ok', 'loading modules... ok', 'ready.'];

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShow(false);
      onDone();
      return;
    }
    if (lineIndex < LINES.length - 1) {
      const t = setTimeout(() => setLineIndex((i) => i + 1), 280);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setShow(false);
      onDone();
    }, 450);
    return () => clearTimeout(t);
  }, [lineIndex, onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-base"
        >
          <div className="font-mono text-sm text-mint w-72">
            {LINES.slice(0, lineIndex + 1).map((line, i) => (
              <p key={i} className="mb-1">
                <span className="text-amber">$</span> {line}
              </p>
            ))}
            <span className="inline-block h-4 w-2 bg-amber animate-blink" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
