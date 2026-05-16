"use client";

import { useEffect, useRef, useState } from "react";

import { interactiveCursorSelector } from "@/constants/motion";
import { canUseFinePointer, getCursorStateClassName } from "@/utils/motion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!canUseFinePointer()) {
      return;
    }

    function handlePointerMove(event: PointerEvent) {
      const cursor = cursorRef.current;

      if (!cursor) {
        return;
      }

      setIsVisible(true);
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
    }

    function handlePointerOver(event: PointerEvent) {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      setIsActive(Boolean(target.closest(interactiveCursorSelector)));
    }

    function handlePointerLeave() {
      setIsVisible(false);
      setIsActive(false);
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerover", handlePointerOver);
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerover", handlePointerOver);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[80] hidden -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-difference transition-[height,width,opacity,background-color,border-color] duration-200 ease-out md:block ${getCursorStateClassName(isActive, isVisible)}`}
      ref={cursorRef}
    />
  );
}
