"use client";
import { useRef, useEffect, useState, type PointerEvent } from "react";
import Link from "next/link";
import gsap from "gsap";
import styles from "./ProjectCard.module.css";

type Project = {
  title: string;
  description: string;
  image?: string;
  hoverImage?: string;
  coverVideo?: string;
  href: string;
  index?: number;
  comingSoon?: boolean;
};

const ProjectCard = ({
  title,
  description,
  image,
  hoverImage,
  coverVideo,
  href,
  index,
  comingSoon = false,
}: Project) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const defaultImgRef = useRef<HTMLImageElement>(null);
  const hoverImgRef = useRef<HTMLImageElement>(null);
  const [isMobile, setIsMobile] = useState(true);
  const [playCover, setPlayCover] = useState(false);

  useEffect(() => {
    if (!coverVideo) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => setPlayCover(!reducedMotion.matches);
    updatePlayback();
    reducedMotion.addEventListener("change", updatePlayback);
    return () => reducedMotion.removeEventListener("change", updatePlayback);
  }, [coverVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!playCover || !video) return;

    // Mobile browsers require the video to be muted before playback is requested.
    video.defaultMuted = true;
    video.muted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        void video.play().catch(() => {
          // Autoplay may still be blocked by browser or device settings.
        });
      } else {
        video.pause();
      }
    });
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [coverVideo, playCover]);

  useEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 1023px)").matches);
  }, []);

  useEffect(() => {
    if (!isMobile && hoverImage && !coverVideo && !comingSoon) {
      gsap.set(defaultImgRef.current, { opacity: 1 });
      gsap.set(hoverImgRef.current, { opacity: 0 });
    }
  }, [isMobile, hoverImage, coverVideo, comingSoon]);

  function animateHover(event: PointerEvent<HTMLAnchorElement>, hovering: boolean) {
    if (event.pointerType !== "mouse") return;
    const media = cardRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (media) {
      gsap.to(media, {
        scale: hovering && !reduceMotion ? 0.975 : 1,
        duration: reduceMotion ? 0 : 0.55,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (isMobile || coverVideo || !hoverImage) return;
    const defaultImage = defaultImgRef.current;
    const alternateImage = hoverImgRef.current;
    if (!defaultImage || !alternateImage) return;

    const fade = { duration: reduceMotion ? 0 : 0.3, overwrite: "auto" as const };
    gsap.to(defaultImage, { ...fade, opacity: hovering ? 0 : 1 });
    gsap.to(alternateImage, { ...fade, opacity: hovering ? 1 : 0 });
  }

  const content = (
    <>
      <div
        ref={cardRef}
        className={`relative aspect-[3/2] overflow-hidden bg-[#d9d9d9] ${styles.media}${comingSoon ? ` ${styles.soonMedia}` : ""}`}
      >
        {coverVideo && playCover ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={coverVideo}
            poster={image}
            preload="metadata"
            muted
            loop
            playsInline
            aria-hidden="true"
          />
        ) : (
          image && (
            <img
              ref={defaultImgRef}
              src={image}
              alt={title}
              className="h-full w-full object-cover"
            />
          )
        )}
        {hoverImage && !coverVideo && !isMobile && !comingSoon && (
          <img
            ref={hoverImgRef}
            src={hoverImage}
            alt={`${title} hover`}
            className="absolute inset-0 h-full w-full object-cover opacity-0"
          />
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="home-card-title">{title}</h3>
        <p className="home-card-copy">{description}</p>
      </div>
    </>
  );

  if (comingSoon) {
    return (
      <div
        className={`project-card ${styles.soon} flex w-full flex-col gap-2.5`}
        data-order={index}
        aria-disabled="true"
      >
        {content}
      </div>
    );
  }

  return (
    <Link
      href={href}
      onPointerEnter={(event) => animateHover(event, true)}
      onPointerLeave={(event) => animateHover(event, false)}
      className="project-card flex w-full flex-col gap-2.5"
      data-order={index}
    >
      {content}
    </Link>
  );
};

export default ProjectCard;
