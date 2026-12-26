import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import Hero from '../components/sections/Hero';
import ProjectCard from '../components/sections/ProjectCard';
import ProjectModal from '../components/sections/ProjectModal';
// import TestimonialsContent from '../components/sections/TestimonialsContent';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { projects, type Project } from '../data/content';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { useState } from 'react';
// import CertificationsContent from '../components/sections/CertificationsContent';

export default function Home() {
  useDocumentHead(
    'Ashok Kumar Reddy | Full Stack Developer | Backend Engineering',
    'Ashok Kumar Reddy is a Full Stack Developer with a backend engineering focus and experience in Node.js, Express.js, React.js, MongoDB, PostgreSQL, and REST APIs.'
  );
  const [active, setActive] = useState<Project | null>(null);

  return (
    <PageTransition>
      <Hero />
      <div className="section-pad">
        <div className="container-x">
          <SectionHeading endpoint="GET /projects?featured=true" title="Featured projects" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} onOpen={() => setActive(p)} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button as="a" href="/projects" variant="secondary" icon={<ArrowRight size={15} />}>View all projects</Button>
          </div>
        </div>
      </div>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </PageTransition>
  );
}


