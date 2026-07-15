import PageTransition from '../components/layout/PageTransition';
import ResumeContent from '../components/sections/ResumeContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Resume() {
  useDocumentHead('Resume — Software Engineer Portfolio', 'Downloadable resume and skills summary.');
  return (
    <PageTransition>
      <ResumeContent />
    </PageTransition>
  );
}
