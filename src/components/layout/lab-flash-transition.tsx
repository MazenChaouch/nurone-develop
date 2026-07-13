"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TRANSITION_KEY = "lab-transition";

interface LabTransitionProps {
  nextLabPath: string | null;
  triggerRef: RefObject<HTMLElement | null>;
}

export function LabTransition({ nextLabPath, triggerRef }: LabTransitionProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const firedRef = useRef(false);

  /* ── Incoming transition: fade overlay out on new page ─────────── */
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const incoming = sessionStorage.getItem(TRANSITION_KEY) === "1";
    if (!incoming) {
      gsap.set(overlay, { opacity: 0, pointerEvents: "none" });
      return;
    }

    sessionStorage.removeItem(TRANSITION_KEY);

    document.body.style.overflow = "hidden";
    gsap.set(overlay, { opacity: 1, pointerEvents: "all" });

    const page = document.querySelector<HTMLElement>("main");
    if (page) {
      gsap.set(page, { scale: 1.02, filter: "blur(6px)" });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        gsap.set(overlay, { pointerEvents: "none" });
        if (page) {
          gsap.set(page, { scale: 1, filter: "blur(0px)" });
        }
      },
    });

    tl.to(overlay, {
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
    });

    if (page) {
      tl.to(
        page,
        {
          scale: 1,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power2.out",
        },
        "<",
      );
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  /* ── Outgoing transition: scale + blur + darken → navigate ─────── */
  useEffect(() => {
    if (!nextLabPath) return;
    if (!triggerRef.current || !overlayRef.current) return;

    const overlay = overlayRef.current;

    gsap.set(overlay, { opacity: 0, pointerEvents: "none" });

    const trigger = ScrollTrigger.create({
      trigger: triggerRef.current,
      start: "bottom top",
      onEnter: () => {
        if (firedRef.current) return;
        firedRef.current = true;

        const page = document.querySelector<HTMLElement>("main");
        if (!page) return;

        document.body.style.overflow = "hidden";
        gsap.set(overlay, { pointerEvents: "all" });

        const tl = gsap.timeline({
          onComplete: () => {
            sessionStorage.setItem(TRANSITION_KEY, "1");
            router.push(nextLabPath);
          },
        });

        tl.to(page, {
          scale: 1.02,
          filter: "blur(6px)",
          duration: 0.5,
          ease: "power2.in",
        });

        tl.to(
          overlay,
          {
            opacity: 1,
            duration: 0.6,
            ease: "power2.inOut",
          },
          "<",
        );
      },
    });

    return () => {
      trigger.kill();
      document.body.style.overflow = "";
    };
  }, [nextLabPath, router, triggerRef]);

  return (
    <div
      ref={overlayRef}
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: "none",
        opacity: 0,
        background:
          "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(15,25,60,0.95) 0%, rgba(8,12,30,0.98) 40%, #050810 100%)",
      }}
    >
      <div
        ref={contentRef}
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle 400px at 50% 50%, rgba(40,80,200,0.15) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}
