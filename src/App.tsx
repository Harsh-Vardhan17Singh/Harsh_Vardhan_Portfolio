import { useEffect, useState } from 'react';
import { ContactSection } from './components/contact/ContactSection';
import { ResumeModal } from './components/contact/ResumeModal';
import { ExperienceTimeline } from './components/experience/ExperienceTimeline';
import { HeroSection } from './components/hero/HeroSection';
import { BootPreloader } from './components/layout/BootPreloader';
import { CommandPalette } from './components/layout/CommandPalette';
import { CustomCursor } from './components/layout/CustomCursor';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { ToastContainer } from './components/layout/ToastContainer';
import { ResearchSection } from './components/research/ResearchSection';
import { AchievementsGrid } from './components/skills/AchievementsGrid';
import { SkillsMatrix } from './components/skills/SkillsMatrix';
import { ProjectsSection } from './components/work/ProjectsSection';
import { useTheme } from './hooks/useTheme';
import { ToastProvider } from './hooks/useToast';

function PortfolioShell() {
  const { isDark, toggleTheme } = useTheme();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [sphereBoostTrigger, setSphereBoostTrigger] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col editorial-grain relative">
      <BootPreloader />
      <CustomCursor />
      <ScrollProgress />

      <Header
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCmdOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="top" className="flex-1 scroll-mt-20">
        <HeroSection
          isDark={isDark}
          sphereBoostTrigger={sphereBoostTrigger}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ProjectsSection />
        <ExperienceTimeline />
        <ResearchSection />
        <SkillsMatrix isDark={isDark} />
        <AchievementsGrid />
        <ContactSection />
      </main>

      <Footer onOpenResume={() => setResumeOpen(true)} />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onBoostSphere={() => setSphereBoostTrigger((c) => c + 1)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <PortfolioShell />
    </ToastProvider>
  );
}
