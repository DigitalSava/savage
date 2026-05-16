"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";

import type { ParallaxImageProps } from "@/types/motion";
import { canUseSmoothMotion } from "@/utils/motion";

gsap.registerPlugin(ScrollTrigger);

export function ParallaxImage({
  alt,
  containerClassName,
  imageClassName = "object-cover",
  priority = false,
  sizes,
  src,
}: Readonly<ParallaxImageProps>) {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const imageElement = imageRef.current;

    if (!imageElement || !canUseSmoothMotion()) {
      return;
    }

    const animation = gsap.fromTo(
      imageElement,
      { yPercent: -4, scale: 1.04 },
      {
        ease: "none",
        scrollTrigger: {
          end: "bottom top",
          scrub: true,
          start: "top bottom",
          trigger: imageElement.parentElement,
        },
        yPercent: 4,
      },
    );

    return () => {
      animation.scrollTrigger?.kill();
      animation.kill();
    };
  }, []);

  return (
    <div className={containerClassName} data-cursor-target="true">
      <div className="absolute inset-0" ref={imageRef}>
        <Image
          alt={alt}
          className={imageClassName}
          fill
          priority={priority}
          sizes={sizes}
          src={src}
        />
      </div>
    </div>
  );
}
