import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { CodingProfilesSection } from './components/CodingProfilesSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LeetCodeSection } from './components/LeetCodeSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { RevealOnScroll } from './components/RevealOnScroll';
import { SkillsSection } from './components/SkillsSection';
import { SocialRail } from './components/SocialRail';

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [animationsPaused, setAnimationsPaused] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    if (animationsPaused) {
      root.classList.add('animations-paused');
    } else {
      root.classList.remove('animations-paused');
    }
  }, [animationsPaused]);

  const handleToggleTheme = (x: number, y: number) => {
    const root = document.documentElement;
    root.style.setProperty('--reveal-x', `${x}px`);
    root.style.setProperty('--reveal-y', `${y}px`);

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (doc.startViewTransition) {
      doc.startViewTransition(() => {
        setIsDark((prev) => !prev);
      });
    } else {
      setIsDark((prev) => !prev);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200">
      <SocialRail />
      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        animationsPaused={animationsPaused}
        onToggleAnimations={() => setAnimationsPaused((prev) => !prev)}
      />
      <main>
        <Hero animationsPaused={animationsPaused} />
        <RevealOnScroll paused={animationsPaused}>
          <ProjectsSection />
        </RevealOnScroll>
        <RevealOnScroll paused={animationsPaused}>
          <LeetCodeSection />
        </RevealOnScroll>
        <RevealOnScroll paused={animationsPaused}>
          <SkillsSection />
        </RevealOnScroll>
        <RevealOnScroll paused={animationsPaused}>
          <AboutSection />
        </RevealOnScroll>
        <RevealOnScroll paused={animationsPaused}>
          <EducationSection />
        </RevealOnScroll>
        <RevealOnScroll paused={animationsPaused}>
          <CertificationsSection />
        </RevealOnScroll>
        <RevealOnScroll paused={animationsPaused}>
          <CodingProfilesSection />
        </RevealOnScroll>
        <RevealOnScroll paused={animationsPaused}>
          <ContactSection />
        </RevealOnScroll>
      </main>
      <Footer />
    </div>
  );
}

export default App;
