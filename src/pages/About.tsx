import PageTransition from '../components/layout/PageTransition';
import AboutContent from '../components/sections/AboutContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function About() {
  useDocumentHead('About — Software Engineer Portfolio', 'Background, education, and career journey of a MERN stack and backend developer.');
  return (
    <PageTransition>
      <AboutContent />
    </PageTransition>
  );
}
