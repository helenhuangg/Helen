"use client";

import useSfx from "./useSfx";
import findMe from "./FindMe.module.css";

const FIND_ME = [
  { label: "Linkedin", href: "https://www.linkedin.com/in/hailuen" },
  { label: "GitHub", href: "https://www.github.com/helenhuangg" },
  {
    label: "Resume",
    href: "/Helen_Huang_Resume.pdf",
    arrow: true,
  },
];

const ArrowIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 12 12" className={className} aria-hidden>
    <path d="M3 9L9 3" />
    <path d="M4.25 3H9V7.75" />
  </svg>
);

export default function BioSidebar({ motion = false }: { motion?: boolean }) {
  const playSelectSfx = useSfx("/audio/select.mp3");

  return (
    <aside aria-label="About Helen Huang" className="home-sidebar">
      <div className="flex max-w-[380px] flex-col gap-4">
        <p className="hero-bio hero-fade">
          <span className="hero-bio-name">Helen Huang</span>{" "}
          {motion ? (
            <>
              is a designer working across motion and graphics, using{" "}
              <span className="hero-bio-em">typography, color, and timing</span>{" "}
              to make ideas expressive and easy to follow.
            </>
          ) : (
            <>
              is a product designer making everyday experiences feel welcoming
              and easy to use, from thoughtful{" "}
              <span className="hero-bio-em">systems</span> to expressive,
              motion-driven <span className="hero-bio-em">interactions</span>.
            </>
          )}
        </p>
        <p className="hero-bio hero-fade">
          Currently studying computer science & design @{" "}
          <span className="hero-bio-em-soft">Yale</span>, a campus leader @{" "}
          <span className="hero-bio-em">Figma</span>, and a student product
          designer @ <span className="hero-bio-em">Adobe</span>.
        </p>
      </div>

      <div className="hero-fade flex flex-col items-start gap-2">
        <p className="find-me-label">Find me</p>
        <div className="flex flex-col items-start gap-1">
          {FIND_ME.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`find-me-link ${findMe.link}`}
              onClick={playSelectSfx}
            >
              {!item.arrow && (
                <span className={findMe.dash} aria-hidden>
                  <svg viewBox="0 0 12 4">
                    <path d="M1 2H11" pathLength="1" />
                  </svg>
                </span>
              )}
              <span className={item.arrow ? undefined : findMe.label}>
                {item.label}
              </span>
              {item.arrow && (
                <span className={findMe.arrow} aria-hidden>
                  <ArrowIcon className={findMe.arrowOut} />
                  <ArrowIcon className={findMe.arrowIn} />
                </span>
              )}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
