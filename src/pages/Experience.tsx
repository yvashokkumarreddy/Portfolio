import PageTransition from '../components/layout/PageTransition';
import ExperienceContent from '../components/sections/ExperienceContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Experience() {
  useDocumentHead('Experience — Software Engineer Portfolio', 'Professional experience building backend features and REST APIs.');
  return (
    <PageTransition>
      <ExperienceContent />
    </PageTransition>
  );
}
