import afterHoursCover from "@/assets/aj-after-hours-cover.jpg.asset.json";
import afterHoursVideo from "@/assets/aj-after-hours.mp4.asset.json";
import cafeCover from "@/assets/aj-cafe-visit-cover.jpg.asset.json";
import cafeVideo from "@/assets/aj-cafe-visit.mp4.asset.json";
import cafePhoto from "@/assets/aj-cafe-lifestyle.jpeg.asset.json";
import eveningPhoto from "@/assets/aj-evening-lifestyle.jpeg.asset.json";
import jaipurArchPhoto from "@/assets/aj-jaipur-arch.jpeg.asset.json";
import skinPhoto from "@/assets/skin1.jpeg";
import cafeSkinPhoto from "@/assets/cafe and skin.jpeg";
import skinMakeupVideo from "@/assets/skinandmakeup.mp4";
import makeupVideo from "@/assets/makeup.mp4";

export const contactEmail = "aj49.ugc@gmail.com";
export const instagramUrl = "https://www.instagram.com/aparaj.ugc?cnvx=MWExYXA0ZGMwaHd3Zg==";
export const heroPhotoUrl = jaipurArchPhoto.url;

export const portfolioFilters = [
  "All",
  "Skincare & Makeup",
  "Aesthetic Cafes",
  "Lux Lifestyle",
] as const;

export type PortfolioFilter = (typeof portfolioFilters)[number];
export type PortfolioCategory = Exclude<PortfolioFilter, "All">;

type SharedProject = {
  id: string;
  title: string;
  category: PortfolioCategory;
  alt: string;
};

export type PortfolioProject =
  | (SharedProject & { kind: "video"; source: string; poster: string })
  | (SharedProject & { kind: "image"; source: string });

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    id: "after-hours-glow",
    title: "After-hours glow",
    category: "Skincare & Makeup",
    kind: "video",
    source: afterHoursVideo.url,
    poster: afterHoursCover.url,
    alt: "AJ in a close-up beauty moment after dark.",
  },
  {
    id: "slow-sips",
    title: "Slow sips, soft light",
    category: "Aesthetic Cafes & Skincare",
    kind: "video",
    source: cafeVideo.url,
    poster: cafeCover.url,
    alt: "AJ enjoying a drink in a softly lit cafe.",
  },
  {
    id: "garden-after-dark",
    title: "Garden-side after dark",
    category: "Lux Lifestyle & Makeup",
    kind: "image",
    source: eveningPhoto.url,
    alt: "AJ in a softly lit evening garden with tropical leaves.",
  },
  {
    id: "warm-cafe-story",
    title: "A little cafe story",
    category: "Aesthetic Cafes & Makeup",
    kind: "image",
    source: cafePhoto.url,
    alt: "AJ posing in a warmly lit bar and cafe interior.",
  },
  {
    id: "jaipur-colour-story",
    title: "A Jaipur colour story",
    category: "Lux Lifestyle & Travel",
    kind: "image",
    source: jaipurArchPhoto.url,
    alt: "AJ in a light-blue look against a peach Jaipur facade with teal arches.",
  },
];

export function filterPortfolio(
  projects: readonly PortfolioProject[],
  filter: PortfolioFilter,
): PortfolioProject[] {
  if (filter === "All") return [...projects];
  return projects.filter((project) => project.category === filter);
}

export const editHighlights = [
  {
    number: "01",
    title: "Golden-hour & natural aesthetics",
    description: "Dewy skin textures and editorial cafe table framing.",
    icon: "sun",
  },
  {
    number: "02",
    title: "3-second hook strategy",
    description: "Built to stop the scroll on Instagram Reels & Shorts.",
    icon: "sparkles",
  },
  {
    number: "03",
    title: "Fast, brand-ready delivery",
    description: "Edited vertical videos + raw B-roll delivered in 3–5 days.",
    icon: "clapperboard",
  },
] as const;

export const collaborationPackages = [
  {
    number: "01",
    title: "Single Reel Concept",
    description: "One thoughtful, scroll-stopping vertical concept for your brand.",
  },
  {
    number: "02",
    title: "3-Video Brand Bundle",
    description: "Three short-form videos with a cohesive visual point of view.",
  },
  {
    number: "03",
    title: "Cafe & Hospitality Visit",
    description: "An editorial visit capturing the atmosphere, details, and experience.",
  },
] as const;
