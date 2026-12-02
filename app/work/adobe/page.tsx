"use client";

import WorkNav from "@/app/components/WorkNav";
import WorkHeader from "@/app/components/WorkHeader";

export default function Adobe() {
  return (
    <div className="w-full pt-[5vh] lg:pt-[calc(5rem+5vh)]">
      <WorkNav sections={[]} />

      <div className="flex flex-col gap-[10px] items-start p-[10px] px-[var(--site-gutter)] lg:pl-[calc(var(--site-gutter)+10rem+0.75rem)]">
        <WorkHeader subtitle="FIGBUILD 2026" title="Adobe" />
      </div>
    </div>
  );
}
