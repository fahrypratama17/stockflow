import { useWelcomeAnimations } from "@/hooks/use-welcome-animation";
import { useWelcomeContent } from "@/hooks/use-welcome-content";
import { useWelcomeCursor } from "@/hooks/use-welcome-cursor";
import { Head } from "@inertiajs/react";
import { useRef } from "react";
import WelcomeHeader from "./welcome/WelcomeHeader";
import HeroSection from "./welcome/HeroSection";
import AboutSection from "./welcome/AboutSection";
import BenefitSection from "./welcome/BenefitSection";
import CTASection from "./welcome/CTASection";
import WelcomeFooter from "./welcome/WelcomeFooter";

export default function Welcome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const cursorRef = useWelcomeCursor(rootRef);
  const { navigation, benefits, year } = useWelcomeContent();

  useWelcomeAnimations(rootRef);

  return (
    <>
      <Head title="Kelola Stok dengan Lebih Jelas" />

      <div
        ref={rootRef}
        className="relative isolate min-h-screen overflow-x-clip bg-background text-foreground"
      >
        <div
          data-scroll-progress
          className="pointer-events-none fixed left-0 top-0 z-60 h-0.75 w-full origin-left scale-x-0 bg-primary motion-reduce:hidden"
        />
        <div
          ref={cursorRef}
          className="pointer-events-none fixed left-0 top-0 z-70 -ml-3 -mt-3 hidden size-6 rounded-full border border-primary bg-primary/20 opacity-0 transition-opacity duration-150 pointer-fine:block motion-reduce:hidden"
        />

        <WelcomeHeader navigation={navigation} />

        <main>
          <HeroSection navigation={navigation} />
          <AboutSection />
          <BenefitSection benefits={benefits} />
          <CTASection navigation={navigation} />
        </main>

        <WelcomeFooter year={year} />
      </div>
    </>
  );
}
