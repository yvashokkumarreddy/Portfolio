import PageTransition from '../components/layout/PageTransition';
import SkillsContent from '../components/sections/SkillsContent';
import { useDocumentHead } from '../hooks/useDocumentHead';

export default function Skills() {
  useDocumentHead('Skills — Software Engineer Portfolio', 'Technical skills across frontend, backend, databases, and developer tools.');
  return (
    <PageTransition>
      <SkillsContent />
    </PageTransition>
  );
}
