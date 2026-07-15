import PageTransition from '../components/layout/PageTransition';
import ProjectsContent from '../components/sections/ProjectsContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Projects() {
  useDocumentHead('Projects — Software Engineer Portfolio', 'Selected projects including ecommerce backends, real-time apps, and REST APIs.');
  return (
    <PageTransition>
      <ProjectsContent />
    </PageTransition>
  );
}
