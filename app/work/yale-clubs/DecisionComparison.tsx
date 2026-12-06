"use client";

import { useId, useState } from "react";
import styles from "./decisions.module.css";

type Decision = {
  image: "filters" | "card" | "search" | "profile";
  title: string;
  description: string;
  alt: string;
  beforeAlt: string;
};

export default function DecisionComparison({
  image,
  title,
  description,
  alt,
  beforeAlt,
}: Decision) {
  const [showBefore, setShowBefore] = useState(false);
  const visualId = useId();
  const beforeImage = image === "search"
    ? "/images/yaleclubs-directory-before.png"
    : `/images/yaleclubs-before-${image}.png`;

  return (
    <div className={styles.row}>
      <div className={styles.copy}>
        <h3>{title}</h3>
        <p>{description}</p>
        <button
          type="button"
          className={styles.toggle}
          aria-controls={visualId}
          onClick={() => setShowBefore(!showBefore)}
        >
          {showBefore ? "View after" : "View before"}
        </button>
      </div>
      <div id={visualId} className={styles.visual} data-before={showBefore}>
        <div
          className={`${styles.crop} ${styles[image]}`}
          aria-hidden={showBefore}
        >
          <img
            src={`/images/yaleclubs-decision-${image}.png`}
            alt={alt}
            loading="lazy"
          />
        </div>
        <img
          className={styles.beforeImage}
          src={beforeImage}
          alt={beforeAlt}
          aria-hidden={!showBefore}
          loading="lazy"
        />
      </div>
    </div>
  );
}
