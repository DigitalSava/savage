"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { CustomCursor } from "@/components/motion/custom-cursor";
import { canUseSmoothMotion } from "@/utils/motion";

gsap.registerPlugin(ScrollTrigger);

export function MotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    if (!canUseSmoothMotion()) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      syncTouch: false,
      wheelMultiplier: 0.95,
    });
    const updateScrollTrigger = () => ScrollTrigger.update();
    const updateLenis = (time: number) => lenis.raf(time * 1000);

    lenis.on("scroll", updateScrollTrigger);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    if (!canUseSmoothMotion()) {
      return;
    }

    window.scrollTo({ behavior: "smooth", top: 0 });
    ScrollTrigger.refresh();
  }, [pathname]);

  return <CustomCursor />;
}
