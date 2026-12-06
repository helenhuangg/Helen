"use client";

import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { useState } from "react";
import styles from "./comparison.module.css";

export default function DirectoryComparison() {
  const [position, setPosition] = useState(50);

  return (
    <figure className={styles.comparison}>
      <figcaption className={styles.labels}>
        <span>Before</span>
        <span>After</span>
      </figcaption>
      <div className={styles.frame}>
        <Image
          src="/images/yaleclubs-directory-after.png"
          alt="Redesigned club directory with a filter sidebar and membership status on each card"
          fill
          sizes="(max-width: 840px) 100vw, 840px"
        />
        <Image
          src="/images/yaleclubs-directory-before.png"
          alt="Original club directory with a filter button above a three-column grid of clubs"
          fill
          sizes="(max-width: 840px) 100vw, 840px"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        <span
          className={styles.divider}
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <span className={styles.handle}>
            <ChevronsLeftRight size={20} />
          </span>
        </span>
        <input
          className={styles.slider}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
          aria-label="Compare the original and redesigned YaleClubs directory"
          aria-valuetext={`${position}% before, ${100 - position}% after`}
        />
      </div>
    </figure>
  );
}
