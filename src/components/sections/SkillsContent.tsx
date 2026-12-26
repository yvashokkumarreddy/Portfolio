import SectionHeading from '../ui/SectionHeading';
import { skills } from '../../data/content';

export default function SkillsContent() {
  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading
          endpoint="GET /skills"
          title="Technical toolkit"
          description="A backend-first toolkit within a balanced full-stack profile, grouped by the work and technologies I have used."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((cat, index) => (
            <div key={cat.category} className={`card-surface p-6 ${index === 0 ? 'border-amber/50 bg-amber/5 shadow-[0_0_0_1px_rgba(242,184,75,0.16)]' : ''}`}>
              <h3 className={`font-display text-lg font-semibold mb-5 ${index === 0 ? 'text-amber' : 'text-ink'}`}>{cat.category}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span key={item.name} className="rounded-full border border-edge bg-base/40 px-3 py-1.5 font-mono text-xs text-ink">{item.name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

