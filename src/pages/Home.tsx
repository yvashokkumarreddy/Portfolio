import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import Hero from '../components/sections/Hero';
import AchievementCounters from '../components/sections/AchievementCounters';
import ProjectCard from '../components/sections/ProjectCard';
import ProjectModal from '../components/sections/ProjectModal';
// import TestimonialsContent from '../components/sections/TestimonialsContent';
import FAQContent from '../components/sections/FAQContent';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { projects, type Project } from '../data/content';
import { useDocumentHead } from '../hooks/useDocumentHead';
import { useState } from 'react';
import AboutContent from '../components/sections/AboutContent';
import SkillsContent from '../components/sections/SkillsContent';
import ExperienceContent from '../components/sections/ExperienceContent';
// import CertificationsContent from '../components/sections/CertificationsContent';
import ResumeContent from '../components/sections/ResumeContent';

export default function Home() {
  useDocumentHead(
    'Software Engineer Portfolio — MERN Stack & Backend Developer',
    'Portfolio of a MERN stack and backend developer specializing in REST APIs, authentication, and full-stack web applications.'
  );
  const [active, setActive] = useState<Project | null>(null);

  return (
    <PageTransition>
      <Hero />
      <AchievementCounters />

      <div className="section-pad">
        <div className="container-x">
          <SectionHeading endpoint="GET /projects?featured=true" title="Featured projects" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} onOpen={() => setActive(p)} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/projects">
              <Button variant="secondary" icon={<ArrowRight size={15} />}>
                View all projects
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <hr className="border-y border-edge bg-surface/30" />
      <AboutContent />
      <hr className="border-y border-edge bg-surface/30" />
      <SkillsContent />
      <hr className="border-y border-edge bg-surface/30" />
      <ExperienceContent />
      {/* <hr className="border-y border-edge bg-surface/30" />
      <CertificationsContent /> */}
      <hr className="border-y border-edge bg-surface/30" />
      <ResumeContent   />
      {/* <hr className="border-y border-edge bg-surface/30" />
      <TestimonialsContent /> */}
      <hr className="border-y border-edge bg-surface/30" />
      <FAQContent />

      <div className="section-pad text-center">
        <div className="container-x">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink mb-4">
            Let's build something reliable together.
          </h2>
          <Link to="/contact">
            <Button variant="primary" icon={<ArrowRight size={15} />}>
              Get in touch
            </Button>
          </Link>
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </PageTransition>
  );
}
