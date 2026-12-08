import type { Metadata } from "next";
import CraftGallery from "../fun/CraftGallery";

export const metadata: Metadata = {
  title: "Motion Design | Helen Huang",
  description: "Selected motion design work by Helen Huang.",
  robots: { index: false },
};

export default function MotionPage() {
  return <CraftGallery motionOnly />;
}
