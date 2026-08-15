import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import type { Project } from '../../data/content';
import Badge from '../ui/Badge';

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [slide, setSlide] = useState(0);
  const slides = 3;

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[95] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl max-h-[85vh] overflow-y-auto card-surface"
        >
          <div className="relative aspect-video border-b border-edge bg-gradient-to-br from-surface to-base flex items-center justify-center">
            <button
              onClick={onClose}
              aria-label="Close"
              className="focus-ring absolute top-3 right-3 rounded-full border border-edge bg-base/70 p-1.5 text-muted hover:text-ink"
            >
              <X size={16} />
            </button>
            <p className="font-mono text-xs text-muted">
              <img src={project.projectImgs[slide]} alt={`${project.name} screenshot ${slide + 1}`} className="max-h-full max-w-full object-contain" />
              {/* gallery placeholder {slide + 1}/{slides} */}
            </p>
            <button
              onClick={() => setSlide((s) => (s - 1 + slides) % slides)}
              className="focus-ring absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-edge bg-base/70 p-1.5 text-muted hover:text-ink"
              aria-label="Previous image"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setSlide((s) => (s + 1) % slides)}
              className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-edge bg-base/70 p-1.5 text-muted hover:text-ink"
              aria-label="Next image"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
              <h3 className="font-display text-2xl font-semibold text-ink">{project.name}</h3>
              <div className="flex gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl.includes('PLACEHOLDER') ? '#' : project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-ink"
                  >
                    <GithubIcon size={14} /> Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl.includes('PLACEHOLDER') ? '#' : project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1 font-mono text-xs text-amber hover:text-mint"
                  >
                    <ExternalLink size={14} /> Live
                  </a>
                )}
              </div>
            </div>
            <p className="text-amber text-sm mb-4">{project.tagline}</p>
            <p className="text-muted leading-relaxed mb-6">{project.description}</p>

            {project.stats && (
              <div className="flex gap-6 mb-6">
                {project.stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-xl font-semibold text-mint">{s.value}</p>
                    <p className="font-mono text-[11px] text-muted uppercase tracking-wide">{s.label}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2 mb-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-mint mb-2">Features</h4>
                <ul className="space-y-1.5 text-sm text-ink/90">
                  {project.features.map((f) => (
                    <li key={f}>&bull; {f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-mint mb-2">Challenges Solved</h4>
                <ul className="space-y-1.5 text-sm text-ink/90">
                  {project.challenges.map((c) => (
                    <li key={c}>&bull; {c}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <Badge key={t} tone="mint">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
