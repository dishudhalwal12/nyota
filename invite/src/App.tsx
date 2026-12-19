import { useEffect } from 'react';
import Lenis from 'lenis';
import FloatingMusicPlayer from './components/FloatingMusicPlayer';
import HeroSection from './components/HeroSection';
import DamaskInviteSection from './components/DamaskInviteSection';
import EnvelopeMapSection from './components/EnvelopeMapSection';
import DioramaStageSection from './components/DioramaStageSection';
import CoupleMessageSection from './components/CoupleMessageSection';
import RsvpAndInfoSection from './components/RsvpAndInfoSection';
import FollowActionSection from './components/FollowActionSection';
import CountdownFooterSection from './components/CountdownFooterSection';

export default function App() {
  /* Buttery momentum scrolling (desktop wheel + mobile touch alike) */
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    /* overflow-x-clip (never overflow-hidden) so the envelope's sticky stage keeps working */
    <div className="min-h-screen overflow-x-clip bg-[#2C1647] font-cormorant text-[#F7EED8] antialiased">
      <FloatingMusicPlayer />
      <main>
        <HeroSection />
        <DamaskInviteSection />
        <EnvelopeMapSection />
        <DioramaStageSection />
        <CoupleMessageSection />
        <RsvpAndInfoSection />
        <FollowActionSection />
        <CountdownFooterSection />
      </main>
    </div>
  );
}
