"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { usePreloader } from "./components/PreloaderContext";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ProjectCard from "./components/projectCard";
import BioSidebar from "./components/BioSidebar";
import Preloader from "./components/preloader";
import PuddleBackground from "./components/PuddleBackground";

const projects = [
  {
    title: "YaleClubs",
    description:
      "Helping Yale students go from discovering a club to showing up for their first meeting.",
    tags: ["Product"],
    image: "/images/yale-clubs.png",
    coverVideo: "/videos/yaleclubs-1500x1000.mp4",
    href: "/work/yale-clubs",
    size: "large" as const,
  },
  {
    title: "YHack 2026",
    description:
      "A hackathon site worth falling for. Designed from scratch in five weeks for YHack 2026, which drew ~800 registrations.",
    tags: ["Product"],
    image: "/images/yhack1.png",
    coverVideo: "/videos/yhack-1500x1000.mp4",
    href: "/work/yhack",
    size: "large" as const,
  },
  {
    title: "Libra: Your Balance but Better",
    description:
      "What if your phone could show you how steady you are in real time?",
    tags: ["Product"],
    image: "/images/libra1.png",
    coverVideo: "/videos/onboard.mp4",
    href: "/work/libra",
    size: "small" as const,
  },
  {
    title: "World Studios Yale",
    description:
      "I sketched how the World Studios Yale site would look and move, then designed the interactions, wrote the content, and built it from scratch.",
    tags: ["Product"],
    image: "/images/world-studios-yale.jpg",
    coverVideo: "/videos/world-studios-yale.mp4",
    href: "https://worldstudiosyale.com/",
    size: "large" as const,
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

const Home = () => {
  const { hasShown, markShown } = usePreloader();
  const [loading, setLoading] = useState(!hasShown);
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

    gsap
      .timeline({ defaults: { duration: 0.45, ease: "power2.out" } })
      .from(".hero-fade", {
        opacity: 0,
        filter: "blur(4px)",
        y: 12,
        stagger: 0.07,
      })
      .from(".project-card", { opacity: 0, y: 12, stagger: 0.07 }, 0.22);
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
        className={`home-layout transition-opacity duration-300 ${loading ? "opacity-0" : "opacity-100"}`}
        inert={loading}
      >
        <BioSidebar />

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
