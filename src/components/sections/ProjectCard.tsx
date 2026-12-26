import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons';
import type { Project } from '../../data/content';
import Badge from '../ui/Badge';
// import grozaar from '../../../public/projects/grozaar.png'

export default function ProjectCard({ project, onOpen, index }: { project: Project; onOpen: () => void; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
      className="card-surface group flex flex-col overflow-hidden"
    >
      <div className="relative flex aspect-video items-center justify-center border-b border-edge bg-gradient-to-br from-surface to-base">
        {project.imgUrl ? <img src={project.imgUrl} alt={`${project.name} project screenshot`} width="1200" height="675" loading="lazy" className="h-full w-full object-cover" /> : <div className="px-5 text-center"><p className="font-display text-xl font-semibold text-ink">{project.name}</p><p className="mt-2 font-mono text-xs text-muted">Screenshot unavailable</p></div>}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-ink">{project.name}</h3>
        <p className="mb-2 font-mono text-[11px] text-muted">{project.status}</p>
        <p className="text-sm text-amber mb-3">
          {project.tagline}
        </p>
        <p className="text-sm text-muted leading-relaxed mb-4 line-clamp-3">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.slice(0, 4).map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-edge">
          <button
            onClick={onOpen}
            className="focus-ring inline-flex items-center gap-1 font-mono text-xs text-mint hover:text-amber transition-colors"
          >
            Case study <ArrowUpRight size={13} />
          </button>
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} source code`}
                className="focus-ring text-muted hover:text-ink transition-colors"
              >
                <GithubIcon size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="focus-ring text-muted hover:text-ink transition-colors"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
          <span className="sr-only">Status: {project.status}</span>
        </div>
      </div>
    </motion.div>
  );
}
