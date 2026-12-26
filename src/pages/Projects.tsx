import PageTransition from '../components/layout/PageTransition';
import ProjectsContent from '../components/sections/ProjectsContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Projects() {
  useDocumentHead('Projects | Ashok Kumar Reddy', 'Selected full stack projects including GroZaar, IsOpenNow, and PGManagementHub.');
  return (
    <PageTransition>
      <h1 className="sr-only">Projects by Ashok Kumar Reddy</h1>
      <ProjectsContent />
    </PageTransition>
  );
}

