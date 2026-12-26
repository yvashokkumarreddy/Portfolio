import PageTransition from '../components/layout/PageTransition';
import AboutContent from '../components/sections/AboutContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function About() {
  useDocumentHead('About | Ashok Kumar Reddy | Backend Engineering', 'Full Stack Developer career journey, backend engineering interests, and software quality experience.');
  return (
    <PageTransition>
      <h1 className="sr-only">About Ashok Kumar Reddy</h1>
      <AboutContent />
    </PageTransition>
  );
}

