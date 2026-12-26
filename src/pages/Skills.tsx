import PageTransition from '../components/layout/PageTransition';
import SkillsContent from '../components/sections/SkillsContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Skills() {
  useDocumentHead('Skills | Ashok Kumar Reddy | Backend and Full Stack Development', 'Backend engineering skills in Node.js, Express.js, REST APIs, and databases, alongside frontend capabilities.');
  return (
    <PageTransition>
      <h1 className="sr-only">Full Stack Developer Skills</h1>
      <SkillsContent />
    </PageTransition>
  );
}

