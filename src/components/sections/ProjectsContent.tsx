import { useCallback, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { projects, type Project } from '../../data/content';

const ALL_TECH = Array.from(new Set(projects.flatMap((p) => p.tech)));

export default function ProjectsContent() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<string>('All');
  const [active, setActive] = useState<Project | null>(null);
  const closeModal = useCallback(() => setActive(null), []);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesQuery =
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === 'All' || p.tech.includes(filter);
      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading
          endpoint="GET /projects"
          title="Selected work"
          description="A mix of shipped features and personal builds — search or filter by technology."
        />

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              aria-label="Search projects"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="focus-ring w-full rounded-lg border border-edge bg-surface/50 py-2.5 pl-9 pr-3 font-mono text-sm text-ink placeholder:text-muted outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', ...ALL_TECH].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`focus-ring rounded-full border px-3 py-1.5 font-mono text-xs transition-colors ${
                  filter === t ? 'border-amber text-amber bg-amber/10' : 'border-edge text-muted hover:text-ink'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="card-surface p-8 text-center"><p className="font-mono text-sm text-muted">No projects match the current search and filters.</p><button type="button" onClick={() => { setQuery(''); setFilter('All'); }} className="focus-ring mt-4 rounded-full border border-edge px-4 py-2 font-mono text-xs text-ink hover:border-amber">Clear filters</button></div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} onOpen={() => setActive(p)} />
            ))}
          </div>
        )}
      </div>

      <ProjectModal project={active} onClose={closeModal} />
    </div>
  );
}
