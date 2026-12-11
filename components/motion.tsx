"use client";
import { useEffect } from "react";
import gsap from "gsap";

export function HomeMotion() {
  useEffect(() => {
    if (
      !matchMedia(
        "(prefers-reduced-motion: no-preference) and (min-width: 760px)",
      ).matches
    )
      return;
    let active = true;
    const context = gsap.context(() => {
      try {
        if (!sessionStorage.getItem("gandom-intro")) {
          sessionStorage.setItem("gandom-intro", "seen");
          gsap
            .timeline()
            .fromTo(
              ".wheat-line",
              { strokeDashoffset: 1 },
              { strokeDashoffset: 0, duration: 0.85, ease: "power2.out" },
            )
            .from(".wheat-dust", { opacity: 0, duration: 0.4 }, 0)
            .from(
              ".hero-copy > *",
              {
                opacity: 0.65,
                y: 13,
                stagger: 0.08,
                duration: 0.65,
                ease: "power2.out",
              },
              0.1,
            );
        }
      } catch {}
    });
    import("gsap/ScrollTrigger")
      .then(({ ScrollTrigger }) => {
        if (!active) return;
        gsap.registerPlugin(ScrollTrigger);
        context.add(() =>
          gsap.fromTo(
            ".feature-photo img",
            { scale: 1.04 },
            {
              scale: 1.12,
              ease: "none",
              scrollTrigger: { trigger: ".feature-photo", scrub: true },
            },
          ),
        );
      })
      .catch(() => {});
    return () => {
      active = false;
      context.revert();
    };
  }, []);
  return null;
}
