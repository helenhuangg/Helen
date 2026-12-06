"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { usePreloader } from "./components/PreloaderContext";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ProjectCard from "./components/projectCard";
import useSfx from "./components/useSfx";
import Preloader from "./components/preloader";
import findMe from "./components/FindMe.module.css";
import PuddleBackground from "./components/PuddleBackground";

const projects = [
  {
    title: "YaleClubs",
    description:
      "Helping Yale students go from discovering a club to showing up for their first meeting.",
    tags: ["Product"],
    image: "/images/yale-clubs.png",
    href: "/work/yale-clubs",
    coverVideo: "/videos/yaleclubs-1500x1000.mp4",
    size: "large" as const,
  },
  {
    title: "YHack 2026",
    description: "Designing a hackathon site worth falling for.",
    tags: ["Product"],
    image: "/images/yhack1.png",
    hoverImage: "/images/yhack2.png",
    href: "/work/yhack",
    size: "large" as const,
  },
  {
    title: "Libra: Your Balance but Better",
    description:
      "What if your phone could show you how steady you are in real time?",
    tags: ["Product"],
    image: "/images/libra1.png",
    hoverImage: "/images/libra_thumbnail.png",
    href: "/work/libra",
    size: "small" as const,
  },
  {
    title: "Adobe",
    description: "Contract",
    tags: ["Product"],
    image: "/images/adobe.png",
    href: "/work/adobe",
    comingSoon: true,
    size: "small" as const,
  },
  {
    title: "Bulldog Dispatch",
    description:
      "Motion brand identity and graphics for a high school broadcast.",
    tags: ["motion"],
    image: "/images/bd1.png",
    hoverImage: "/images/bd2.png",
    href: "/work/bulldog-dispatch",
    size: "large" as const,
  },
  {
    title: "Spotify",
    description: "A brand commercial for Student Television Network.",
    tags: ["motion"],
    image: "/images/spotify1.png",
    hoverImage: "/images/spotify2.png",
    href: "/work/spotify",
    size: "small" as const,
  },
];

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

const Home = () => {
  const { hasShown, markShown } = usePreloader();
  const [loading, setLoading] = useState(!hasShown);
  const playSelectSfx = useSfx("/audio/select.mp3");
  const visibleProjects = projects.filter((project) =>
    project.tags.some((tag) => tag.toLowerCase() === "product"),
  );
  const searchParams = useSearchParams();

  useEffect(() => {
    if (loading) return;

    const sectionId =
      searchParams.get("scrollTo") ||
      sessionStorage.getItem("scrollToSection") ||
      (sessionStorage.getItem("scrollToWork") ? "work" : null);
    if (!sectionId) return;

    sessionStorage.removeItem("scrollToSection");
    sessionStorage.removeItem("scrollToWork");

    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ block: "start" });

    if (target && searchParams.get("scrollTo")) {
      window.history.replaceState(null, "", "/");
    }
  }, [loading, searchParams]);

  useGSAP(() => {
    if (
      loading ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    gsap.from(".project-card", {
      opacity: 0,
      y: 16,
      duration: 0.55,
      ease: "power3.out",
      stagger: 0.1,
      delay: 0.25,
    });

    gsap.from(".hero-signature", {
      opacity: 0,
      filter: "blur(8px)",
      y: 20,
      duration: 0.7,
      ease: "power2.out",
    });

    gsap.from(".hero-fade", {
      opacity: 0,
      filter: "blur(4px)",
      y: 16,
      duration: 0.5,
      delay: 0.45,
      stagger: 0.12,
      ease: "power2.out",
    });
  }, [loading]);

  return (
    <>
      {loading && (
        <Preloader
          onComplete={() => {
            markShown();
            setLoading(false);
          }}
        />
      )}
      {!loading && <PuddleBackground />}
      <main
        className={`home-layout transition-opacity duration-500 ${loading ? "opacity-0" : "opacity-100"}`}
        inert={loading}
      >
        <aside aria-label="About Helen Huang" className="home-sidebar">
          <div className="flex max-w-[380px] flex-col gap-4">
            <img
              src="/images/home/helen-signature.png"
              alt="Helen Huang"
              className="hero-signature h-auto w-full max-w-[280px]"
            />
            <p className="hero-bio hero-fade">
              is a product designer making everyday experiences feel welcoming
              and easy to use, from thoughtful{" "}
              <span className="hero-bio-em">systems</span> to expressive,
              motion-driven <span className="hero-bio-em">interactions</span>.
            </p>
            <p className="hero-bio hero-fade">
              Currently, studying computer science & design @{" "}
              <span className="hero-bio-em-soft">Yale</span> and campus leader @{" "}
              <span className="hero-bio-em">Figma</span>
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

        <section id="work" aria-label="Selected work" className="home-work">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.href} {...project} index={index} />
          ))}
        </section>
      </main>
    </>
  );
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Home />
    </Suspense>
  );
}
