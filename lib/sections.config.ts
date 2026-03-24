import { ComponentType } from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Seniors from "@/components/sections/Seniors";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import PracticeInfo from "@/components/sections/PracticeInfo";
import Footer from "@/components/sections/Footer";

/**
 * Homepage section registry.
 *
 * Reorder, comment-out, or add entries here to instantly change
 * which sections appear on the homepage and in what order —
 * no need to touch `app/page.tsx`.
 *
 * Set `enabled: false` to hide a section without deleting it.
 */
export interface SectionEntry {
  /** Unique key used as the React `key` prop */
  key: string;
  /** The React component to render */
  component: ComponentType;
  /** Set to false to temporarily hide this section */
  enabled: boolean;
}

export const homeSections: SectionEntry[] = [
  { key: "navbar", component: Navbar, enabled: true },
  { key: "hero", component: Hero, enabled: true },
  { key: "services", component: Services, enabled: true },
  { key: "seniors", component: Seniors, enabled: true },
  { key: "team", component: Team, enabled: true },
  { key: "practiceinfo", component: PracticeInfo, enabled: true },
  { key: "testimonials", component: Testimonials, enabled: true },
  { key: "contact", component: Contact, enabled: true },
  { key: "footer", component: Footer, enabled: true },
];
