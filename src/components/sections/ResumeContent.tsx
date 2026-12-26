import { Download, Eye } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
// import PlaceholderFlag from '../ui/PlaceholderFlag';
import { skills, experience, education, personal, summary } from '../../data/content';

export default function ResumeContent() {
  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading endpoint="GET /resume" title="Resume" description="Download the full PDF or skim the summary below." />
        <p className="mb-8 max-w-3xl text-muted leading-relaxed">{summary.resume}</p>

        <div className="mb-10 flex flex-wrap gap-4">
          <Button as="a" href={`/${personal.resumeFileName}`} download={personal.resumeFileName} variant="primary" icon={<Download size={16} />}>
            Download Resume
          </Button>
          <Button as="a" href={`/${personal.resumeFileName}`} target="_blank" variant="secondary" icon={<Eye size={16} />}>
            Preview Resume
          </Button>
          
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card-surface p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-mint mb-4">Experience</h3>
            {experience.map((e) => (
              <div key={e.company} className="mb-4 last:mb-0">
                <p className="font-display font-semibold text-ink">{e.role}</p>
                <p className="text-sm text-amber">
                  {e.company} &middot; {e.period}
                </p>
              </div>
            ))}

            <h3 className="font-mono text-xs uppercase tracking-widest text-mint mb-4 mt-6">Education</h3>
            {education.map((e) => (
              <div key={e.degree} className="mb-3 last:mb-0">
                <p className="text-sm text-ink">{e.degree}</p>
                <p className="text-xs text-muted">{e.detail}</p>
              </div>
            ))}
          </div>

          <div className="card-surface p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-mint mb-4">Skills Summary</h3>
            <div className="space-y-4">
              {skills.map((cat) => (
                <div key={cat.category}>
                  <p className="text-xs text-muted mb-2">{cat.category}</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((s) => (
                      <Badge key={s.name}>{s.name}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
