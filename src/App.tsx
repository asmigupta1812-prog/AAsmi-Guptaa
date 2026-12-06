import {useCallback, useEffect, useRef, useState} from 'react';
import {CampusGallerySection} from './components/CampusGallerySection';
import {CentresSection} from './components/CentresSection';
import {EcosystemSection} from './components/EcosystemSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProgramDetailModal} from './components/ProgramDetailModal';
import {ProgramsSection} from './components/ProgramsSection';
import {ECOSYSTEM_PILLARS, type ProgramItem} from './data/pioneerData';
import {computeScrollAtmosphere, cycleIndex} from './utils/pioneerLogic';
import {glacialAudio} from './webgl/audioSynth';
import {GlacialStage} from './webgl/GlacialStage';

export default function App() {
  const scrollProgressRef = useRef(0);
  const [isDarkSurface, setIsDarkSurface] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [loaderHidden, setLoaderHidden] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [preselectedProgramId, setPreselectedProgramId] = useState('school-foundation');
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  useEffect(() => {
    if (loaderHidden) return;
    if (!sceneReady) {
      const safetyTimer = window.setTimeout(() => setLoaderHidden(true), 1200);
      return () => window.clearTimeout(safetyTimer);
    }
    const timer = window.setTimeout(() => setLoaderHidden(true), 360);
    return () => window.clearTimeout(timer);
  }, [sceneReady, loaderHidden]);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const state = computeScrollAtmosphere(window.scrollY, maxScroll);
      scrollProgressRef.current = state.progress;
      setIsDarkSurface(state.isDarkSurface);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    return () => {
      glacialAudio.dispose();
    };
  }, []);

  const navigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleToggleAudio = () => {
    const next = glacialAudio.toggle();
    setAudioEnabled(next);
  };

  const handleSelectProgram = (program: ProgramItem) => {
    glacialAudio.playChime(698);
    setSelectedProgram(program);
  };

  const handleBookProgram = (programId: string) => {
    setPreselectedProgramId(programId);
    setSelectedProgram(null);
    window.setTimeout(() => {
      navigateToSection('counselling-form');
    }, 60);
  };

  const handleStepPillar = (delta: number) => {
    glacialAudio.playChime(587);
    setActivePillarIndex((prev) =>
      cycleIndex(prev, delta, ECOSYSTEM_PILLARS.length),
    );
  };

  return (
    <div className="relative min-h-screen">
      {/* Igloo-inspired ASCII Preloader */}
      {!loaderHidden && (
        <div
          id="loader"
          aria-hidden="true"
          className={`fixed inset-0 z-50 bg-[#B91C1C] flex flex-col items-center justify-center transition-opacity duration-400 ${
            sceneReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="igloo-ascii" />
        </div>
      )}

      {/* Full-viewport Three.js Glacial Stage */}
      <GlacialStage
        scrollProgressRef={scrollProgressRef}
        activePillarIndex={activePillarIndex}
        onSceneReady={handleSceneReady}
      />

      <Navbar isDarkSurface={isDarkSurface} onNavigate={navigateToSection} />

      <main className="relative z-10">
        <HeroSection
          audioEnabled={audioEnabled}
          onToggleAudio={handleToggleAudio}
          onExplorePrograms={() => navigateToSection('programs')}
          onVisitCentres={() => navigateToSection('centres')}
          onOpenGallery={() => navigateToSection('gallery')}
        />

        <ProgramsSection onSelectProgram={handleSelectProgram} />

        <EcosystemSection
          activeIndex={activePillarIndex}
          onStep={handleStepPillar}
          onSelect={(idx) => {
            glacialAudio.playChime(587);
            setActivePillarIndex(idx);
          }}
        />

        <CampusGallerySection />

        <CentresSection preselectedProgramId={preselectedProgramId} />
      </main>

      <Footer />

      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onBookProgram={handleBookProgram}
      />
    </div>
  );
}
