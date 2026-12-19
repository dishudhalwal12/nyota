import { useEffect } from "react";
import weddingConfig from "./data/weddingConfig";
import { SmoothScroll } from "./lib/SmoothScroll";
import { FloatingMusicPlayer } from "./components/FloatingMusicPlayer";
import { HeroSection } from "./components/HeroSection";
import { DamaskInviteSection } from "./components/DamaskInviteSection";
import { EnvelopeMapSection } from "./components/EnvelopeMapSection";
import { DioramaStageSection } from "./components/DioramaStageSection";
import { CoupleMessageSection } from "./components/CoupleMessageSection";
import { RsvpAndInfoSection } from "./components/RsvpAndInfoSection";
import { FollowActionSection } from "./components/FollowActionSection";
import { CountdownFooterSection } from "./components/CountdownFooterSection";

export default function App() {
  useEffect(() => {
    document.documentElement.lang = "en";
    document.title = `${weddingConfig.couple.groom} & ${weddingConfig.couple.bride} · Wedding Invitation`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", weddingConfig.site.description);
  }, []);

  return (
    <SmoothScroll>
      <FloatingMusicPlayer />
      <main className="relative bg-royal">
        <HeroSection />
        <DamaskInviteSection />
        <EnvelopeMapSection />
        <DioramaStageSection />
        <CoupleMessageSection />
        <RsvpAndInfoSection />
        <FollowActionSection />
        <CountdownFooterSection />
      </main>
    </SmoothScroll>
  );
}
