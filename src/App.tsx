import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { CodingProfilesSection } from './components/CodingProfilesSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { DiamondDivider } from './components/Motifs';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { SocialRail } from './components/SocialRail';

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [animationsPaused, setAnimationsPaused] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const handleToggleTheme = (x: number, y: number) => {
    document.documentElement.style.setProperty('--reveal-x', `${x}px`);
    document.documentElement.style.setProperty('--reveal-y', `${y}px`);

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (docWithTransition.startViewTransition) {
      docWithTransition.startViewTransition(() => {
        setIsDark((prev) => !prev);
      });
    } else {
      setIsDark((prev) => !prev);
    }
  };

  return (
    <div className={`min-h-screen ${animationsPaused ? 'animations-paused' : ''}`}>
      <SocialRail />
      <Navbar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        animationsPaused={animationsPaused}
        onToggleAnimations={() => setAnimationsPaused((p) => !p)}
      />
      <main>
        <Hero animationsPaused={animationsPaused} />
        <DiamondDivider />
        <ProjectsSection />
        <DiamondDivider />
        <SkillsSection />
        <DiamondDivider />
        <AboutSection />
        <DiamondDivider />
        <EducationSection />
        <DiamondDivider />
        <CertificationsSection />
        <DiamondDivider />
        <CodingProfilesSection />
        <DiamondDivider />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
