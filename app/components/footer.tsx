"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./footer.module.css";

const GARDEN_LINKS = [
  { label: "Work", href: "/" },
  { label: "Crafts", href: "/fun" },
  { label: "About", href: "/about" },
];

const SAY_HI_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hailuen" },
  { label: "GitHub", href: "https://www.github.com/helenhuangg" },
  { label: "Resume", href: "/Helen_Huang_Resume.pdf" },
];

const newHavenTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZoneName: "short",
});

function FooterDetails() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(newHavenTime.format(new Date()));
    update();
    const clock = window.setInterval(update, 1000);
    return () => window.clearInterval(clock);
  }, []);

  return (
    <div className="flex flex-col gap-2 sm:self-end">
      <p className={styles.location}>New Haven{time && <time>{time}</time>}</p>
      <p className={styles.credit}>
        © 2026 Helen Huang · Last updated{" "}
        <time dateTime="2026-12-02">12/2/2026</time>
      </p>
    </div>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const isMotion = pathname === "/motion";
  const craft = pathname === "/fun" || isMotion;
  return (
    <footer
      className={`relative w-full overflow-hidden px-[var(--site-gutter)] py-9 ${craft ? styles.craft : ""}`}
    >
      <div className="relative flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <FooterDetails />

        {!isMotion && (
          <div className="flex gap-[69px]">
            <div>
              <p className="footer-heading mb-[17px]">Garden</p>
              <ul className="flex flex-col gap-[17px]">
                {GARDEN_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="footer-heading mb-[17px]">Say hi</p>
              <ul className="flex flex-col gap-[17px]">
                {SAY_HI_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
