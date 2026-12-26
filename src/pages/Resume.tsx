import PageTransition from '../components/layout/PageTransition';
import ResumeContent from '../components/sections/ResumeContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Resume() {
  useDocumentHead('Resume | Ashok Kumar Reddy', 'Full Stack Developer resume for Ashok Kumar Reddy.');
  return (
    <PageTransition>
      <h1 className="sr-only">Resume of Ashok Kumar Reddy</h1>
      <ResumeContent />
    </PageTransition>
  );
}

