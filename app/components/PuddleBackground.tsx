"use client";

import { useEffect } from "react";
import styles from "./PuddleBackground.module.css";

type BluePuddleEl = HTMLElement & {
  drop: (x?: number, y?: number, ambient?: boolean) => void;
};

export default function PuddleBackground() {
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    import("./blue-puddle-element").then(({ defineBluePuddle }) => {
      if (cancelled) return;
      defineBluePuddle();

      const wrapper = document.getElementById("smooth-wrapper");
      if (!wrapper) return;

      const node = document.createElement("div");
      node.className = styles.layer;

      const puddle = document.createElement("blue-puddle") as BluePuddleEl;
      puddle.className = styles.puddle;
      puddle.setAttribute("tabindex", "-1");
      puddle.setAttribute("aria-hidden", "true");
      puddle.setAttribute("intensity", "0.78");

      const interactive = window.matchMedia(
        "(pointer: fine) and (min-width: 1024px)",
      );
      const updateSpeed = () => {
        puddle.setAttribute("speed", interactive.matches ? "1" : "0.55");
      };
      updateSpeed();
      interactive.addEventListener("change", updateSpeed);

      node.appendChild(puddle);
      wrapper.insertBefore(node, wrapper.firstChild);

      const onPointer = (event: PointerEvent) => {
        if (!interactive.matches || event.button !== 0) return;
        const rect = puddle.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX >= rect.right ||
          event.clientY < rect.top ||
          event.clientY >= rect.bottom
        )
          return;
        puddle.drop(
          (event.clientX - rect.left) / rect.width,
          (event.clientY - rect.top) / rect.height,
        );
      };

      window.addEventListener("pointerdown", onPointer);
      cleanup = () => {
        interactive.removeEventListener("change", updateSpeed);
        window.removeEventListener("pointerdown", onPointer);
        node.remove();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
