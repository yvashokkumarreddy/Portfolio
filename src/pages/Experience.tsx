import PageTransition from '../components/layout/PageTransition';
import ExperienceContent from '../components/sections/ExperienceContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Experience() {
  useDocumentHead('Experience | Ashok Kumar Reddy | Full Stack Developer', 'Backend API development internship experience and software quality work as a Full Stack Developer.');
  return (
    <PageTransition>
      <h1 className="sr-only">Professional Experience</h1>
      <ExperienceContent />
    </PageTransition>
  );
}

