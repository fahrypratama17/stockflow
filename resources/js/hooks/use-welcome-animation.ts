import { gsap } from "@/lib/welcome-gsap";
import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";

export function useWelcomeAnimations(
  rootRef: RefObject<HTMLDivElement | null>,
): void {
  useGSAP(
    () => {
      const root = rootRef.current;

      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero]", {
          autoAlpha: 0,
          y: 36,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.12,
        });

        gsap.utils
          .toArray<HTMLElement>("[data-reveal]", root)
          .forEach((element) => {
            gsap.from(element, {
              autoAlpha: 0,
              y: 48,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            });
          });

        const aboutVisual = root.querySelector("[data-about-visual]");

        if (aboutVisual) {
          gsap.fromTo(
            aboutVisual,
            { y: 24 },
            {
              y: -24,
              ease: "none",
              scrollTrigger: {
                trigger: "#about",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }

        gsap.to("[data-scroll-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      });

      return () => media.revert();
    },
    { scope: rootRef },
  );
}
