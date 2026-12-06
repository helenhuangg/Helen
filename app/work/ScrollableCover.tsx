"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./case-study.module.css";

export default function ScrollableCover({
  background,
  preview,
}: {
  background: string;
  preview: { src: string; alt: string };
}) {
  const cover = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = cover.current;
    const layer = sky.current;
    if (!element || !layer) return;

    const media = gsap.matchMedia();
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const tiltX = gsap.quickTo(layer, "rotationX", { duration: 0.55, ease: "power3.out" });
      const tiltY = gsap.quickTo(layer, "rotationY", { duration: 0.55, ease: "power3.out" });
      const move = (event: PointerEvent) => {
        const bounds = element.getBoundingClientRect();
        tiltX((0.5 - (event.clientY - bounds.top) / bounds.height) * 10);
        tiltY(((event.clientX - bounds.left) / bounds.width - 0.5) * 10);
      };
      const reset = () => {
        tiltX(0);
        tiltY(0);
      };

      element.addEventListener("pointermove", move);
      element.addEventListener("pointerleave", reset);
      return () => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerleave", reset);
      };
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={cover} className={styles.interactiveCover}>
      <div ref={sky} className={styles.coverSky} aria-hidden="true">
        <img src={background} alt="" />
      </div>
      <div className={styles.coverPreview} tabIndex={0} role="region" aria-label="Scrollable YaleClubs directory preview">
        <img src={preview.src} alt={preview.alt} width={1440} height={1754} />
      </div>
    </div>
  );
}
