import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import type { Project } from '../../data/content';
import Badge from '../ui/Badge';

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [slide, setSlide] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const slides = project?.projectImgs ?? [];

  useEffect(() => {
    if (!project) { previousFocus.current?.focus(); previousFocus.current = null; return; }
    setSlide(0);
    previousFocus.current ??= document.activeElement as HTMLElement;
    const closeButton = dialogRef.current?.querySelector<HTMLElement>('[data-dialog-close]');
    closeButton?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && slides.length > 1) setSlide((current) => (current - 1 + slides.length) % slides.length);
      if (event.key === 'ArrowRight' && slides.length > 1) setSlide((current) => (current + 1) % slides.length);
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex="0"]'));
      if (!focusable.length) return;
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, slides.length]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[95] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        onClick={onClose}
        role="presentation"
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl max-h-[85vh] overflow-y-auto card-surface"
          role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" ref={dialogRef} tabIndex={-1}
        >
          <div className="relative aspect-video border-b border-edge bg-gradient-to-br from-surface to-base flex items-center justify-center">
            <button
              onClick={onClose}
              aria-label="Close"
              data-dialog-close
              className="focus-ring absolute top-3 right-3 rounded-full border border-edge bg-base/70 p-1.5 text-muted hover:text-ink"
            >
              <X size={16} />
            </button>
            {slides.length > 0 && <img src={slides[slide]} alt={`${project.name} screenshot ${slide + 1}`} className="max-h-full max-w-full object-contain" />}
            {slides.length > 1 && <button
              onClick={() => setSlide((s) => (s - 1 + slides.length) % slides.length)}
              className="focus-ring absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-edge bg-base/70 p-1.5 text-muted hover:text-ink"
              aria-label="Previous image"
            >
              <ChevronLeft size={16} />
            </button>}
            {slides.length > 1 && <button
              onClick={() => setSlide((s) => (s + 1) % slides.length)}
              className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-edge bg-base/70 p-1.5 text-muted hover:text-ink"
              aria-label="Next image"
            >
              <ChevronRight size={16} />
            </button>}
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
              <h2 id="project-dialog-title" className="font-display text-2xl font-semibold text-ink">{project.name}</h2>
              <div className="flex gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-ink"
                  >
                    <GithubIcon size={14} /> Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 font-mono text-xs text-amber hover:text-mint"
                  >
                    <ExternalLink size={14} /> Live
                  </a>
                )}
              </div>
            </div>
            {project.repositories && <div className="mb-5 flex flex-wrap gap-4">{project.repositories.map((repo) => <a key={repo.label} href={repo.url} target="_blank" rel="noopener noreferrer" className="focus-ring font-mono text-xs text-amber hover:text-mint">{repo.label}</a>)}</div>}
            <p className="mb-4 font-mono text-xs text-muted">Status: {project.status}</p>
            <p className="text-amber text-sm mb-4">{project.tagline}</p>
            <p className="text-muted leading-relaxed mb-6">{project.description}</p>
            {project.backendSummary && <section className="mb-6 rounded-xl border border-amber/20 bg-amber/5 p-4"><h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-amber">Backend and integration</h4><p className="text-sm leading-relaxed text-ink/90">{project.backendSummary}</p></section>}

            <div className={`grid gap-6 mb-6 ${project.challenges.length ? 'sm:grid-cols-2' : ''}`}>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-mint mb-2">Application workflows</h4>
                <ul className="space-y-1.5 text-sm text-ink/90">
                  {project.features.map((f) => (
                    <li key={f}>&bull; {f}</li>
                  ))}
                </ul>
              </div>
              {project.challenges.length > 0 && <div><h4 className="font-mono text-xs uppercase tracking-widest text-mint mb-2">Technical challenges</h4><ul className="space-y-1.5 text-sm text-ink/90">{project.challenges.map((c) => <li key={c}>&bull; {c}</li>)}</ul></div>}
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <Badge key={t} tone="mint">
                  {t}
                </Badge>
              ))}
            </div>
            {project.notes && <section className="mt-6 border-t border-edge pt-4" aria-label="Project limitations and verification notes"><h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-mint">Implementation notes</h4><p className="text-sm leading-relaxed text-muted">{project.notes}</p></section>}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
