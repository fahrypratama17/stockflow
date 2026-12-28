import { gsap } from "@/lib/welcome-gsap";
import { useGSAP } from "@gsap/react";
import { useRef, type RefObject } from "react";

export function useWelcomeCursor(rootRef: RefObject<HTMLDivElement | null>) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP({ scope: rootRef });

  useGSAP(
    () => {
      const root = rootRef.current;
      const cursor = cursorRef.current;

      if (!root || !cursor) return;

      const finePointer = window.matchMedia("(pointer: fine)").matches;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (!finePointer || reducedMotion) return;

      const moveX = gsap.quickTo(cursor, "x", {
        duration: 0.25,
        ease: "power3.out",
      });

      const moveY = gsap.quickTo(cursor, "y", {
        duration: 0.25,
        ease: "power3.out",
      });

      const changeScale = gsap.quickTo(cursor, "scale", {
        duration: 0.2,
        ease: "power2.out",
      });

      function onPointerMove(event: PointerEvent) {
        moveX(event.clientX);
        moveY(event.clientY);

        cursor!.style.opacity = "1";

        const interactive =
          event.target instanceof Element &&
          Boolean(event.target.closest("a, button"));

        changeScale(interactive ? 1.7 : 1);
      }

      function onPointerLeave() {
        cursor!.style.opacity = "0";
      }

      const onClick = contextSafe((event: MouseEvent) => {
        if (event.button !== 0) return;

        const ripple = document.createElement("span");

        ripple.className = "welcome-ripple pointer-events-none fixed z-[65] -ml-7 -mt-7 size-14 rounded-full border-2 border-primary";
        ripple.style.left = `${event.clientX}px`;
        ripple.style.top = `${event.clientY}px`;

        root.appendChild(ripple);

        gsap.fromTo(
          ripple,
          { scale: 0, autoAlpha: 0.65 },
          {
            scale: 2.8,
            autoAlpha: 0,
            duration: 0.65,
            ease: "power2.out",
            onComplete: () => ripple.remove(),
          },
        );
      });

      root.addEventListener("pointermove", onPointerMove);
      root.addEventListener("pointerleave", onPointerLeave);
      root.addEventListener("click", onClick);

      return () => {
        root.removeEventListener("pointermove", onPointerMove);
        root.removeEventListener("pointerleave", onPointerLeave);
        root.removeEventListener("click", onClick);

        root.querySelectorAll(".welcome-ripple").forEach((node) => {
          node.remove();
        });
      };
    },
    { scope: rootRef },
  );

  return cursorRef;
}
