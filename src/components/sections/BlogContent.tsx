import SectionHeading from '../ui/SectionHeading';
import { blogPlaceholder } from '../../data/content';
import { Rss } from 'lucide-react';

export default function BlogContent() {
  return (
    <div className="section-pad">
      <div className="container-x">
        <SectionHeading endpoint="GET /blog" title="Writing" />
        <div className="card-surface flex flex-col items-center gap-3 p-12 text-center">
          <Rss size={22} className="text-amber" />
          <p className="max-w-md text-muted leading-relaxed">{blogPlaceholder.note}</p>
        </div>
      </div>
    </div>
  );
}
