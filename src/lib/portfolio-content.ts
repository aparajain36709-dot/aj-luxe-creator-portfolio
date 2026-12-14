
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
import travelPhoto from "@/assets/travel.jpeg";
import skinMakeupPhoto from "@/assets/skin and makeup.jpeg";
import makeupSkinVideo from "@/assets/makeup and skin.mp4";

import makeupSkinCover from "@/assets/makeup and skin cover.png";
import skinandmakeupCover from "@/assets/skinandmakeup cover.png";
import makeupCover from "@/assets/makeup cover.png";
import hero2 from "@/assets/hero2.jpeg";
import hero3 from "@/assets/hero3.jpeg";
import hero4 from "@/assets/hero4.jpeg";
import hero5 from "@/assets/hero5.jpg";



export const contactEmail = "aj49.ugc@gmail.com";
export const instagramHandle = "@j.aparaaaaa";
export const instagramUrl = "https://www.instagram.com/j.aparaaaaa/";
export const heroPhotoUrl = jaipurArchPhoto.url;

export const creatorIntroduction = {
  title: "New to UGC. Full of ideas.",
  description:
    "I’m AJ—a Jaipur creator drawn to dewy skin, charming cafe corners, and everyday luxury. I’m at the start of my UGC journey, bringing curiosity, care, and a fresh eye to every idea.",
  ugcBasics:
    "UGC (user-generated content) is short-form content a brand can share on its own social pages or campaigns. A huge following isn’t the point—the idea, the story, and the way it feels are what matter.",
} as const;

export const creatorStarterSteps = [
  {
    number: "01",
    title: "Pick a little story",
    description:
      "We start with what you’re featuring, who it’s for, and the feeling you want people to remember.",
  },
  {
    number: "02",
    title: "Make the moment yours",
    description:
      "I shape a simple hook, capture the details, and bring a natural point of view to the idea.",
  },
  {
    number: "03",
    title: "Create, then share",
    description:
      "The result is thoughtful vertical content your brand can review and use on its channels.",
  },
] as const;

export const portfolioFilters = [
  "All",
  "Skincare & Makeup",
  "Aesthetic Cafes",
  "Lux Lifestyle & Travel",
] as const;

export type PortfolioFilter = (typeof portfolioFilters)[number];
export type PortfolioCategory = Exclude<PortfolioFilter, "All">;

type SharedProject = {
  id: string;
  title: string;
  categories: PortfolioCategory[];
  alt: string;
};

export type PortfolioProject =
  | (SharedProject & { kind: "video"; source: string; poster: string })
  | (SharedProject & { kind: "image"; source: string });

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    id: "after-hours-glow",
    title: "After-hours glow",
    categories: ["Skincare & Makeup"],
    kind: "video",
    source: afterHoursVideo.url,
    poster: afterHoursCover.url,
    alt: "AJ in a close-up beauty moment after dark.",
  },
  {
    id: "slow-sips",
    title: "Slow sips, soft light",
    categories: ["Aesthetic Cafes", "Skincare & Makeup"],
    kind: "video",
    source: cafeVideo.url,
    poster: cafeCover.url,
    alt: "AJ enjoying a drink in a softly lit cafe.",
  },
  {
    id: "garden-after-dark",
    title: "Garden-side after dark",
    categories: ["Lux Lifestyle & Travel", "Skincare & Makeup"],
    kind: "image",
    source: eveningPhoto.url,
    alt: "AJ in a softly lit evening garden with tropical leaves.",
  },
  {
    id: "warm-cafe-story",
    title: "A little cafe story",
    categories: ["Aesthetic Cafes", "Skincare & Makeup"],
    kind: "image",
    source: cafePhoto.url,
    alt: "AJ posing in a warmly lit bar and cafe interior.",
  },
  {
    id: "jaipur-colour-story",
    title: "A Jaipur colour story",
    categories: ["Lux Lifestyle & Travel"],
    kind: "image",
    source: jaipurArchPhoto.url,
    alt: "AJ in a light-blue look against a peach Jaipur facade with teal arches.",
  },
  {
    id: "skin-glow",
    title: "A little skin glow",
    categories: ["Skincare & Makeup"],
    kind: "image",
    source: skinPhoto,
    alt: "Beauty and skincare photograph.",
  },
  {
    id: "cafe-skin-story",
    title: "Cafe & skin moments",
    categories: ["Aesthetic Cafes", "Skincare & Makeup"],
    kind: "image",
    source: cafeSkinPhoto,
    alt: "Aesthetic cafe and beauty photograph.",
  },
  {
    id: "skin-makeup-reel",
    title: "Skin & makeup story",
    categories: ["Skincare & Makeup"],
    kind: "video",
    source: skinMakeupVideo,
    poster: skinandmakeupCover,
    alt: "Skincare and makeup video featuring AJ.",
  },
  {
    id: "makeup-reel",
    title: "The makeup edit",
    categories: ["Skincare & Makeup"],
    kind: "video",
    source: makeupVideo,
    poster: makeupCover,
    alt: "Makeup video featuring AJ.",
  },
  {
    id: "travel-story",
    title: "A little travel story",
    categories: ["Lux Lifestyle & Travel"],
    kind: "image",
    source: travelPhoto,
    alt: "Travel and lifestyle photograph.",
  },
  {
    id: "skin-makeup-photo",
    title: "Skin & makeup moments",
    categories: ["Skincare & Makeup"],
    kind: "image",
    source: skinMakeupPhoto,
    alt: "Skincare and makeup photograph.",
  },
  {
    id: "makeup-skin-reel",
    title: "Makeup & skin edit",
    categories: ["Skincare & Makeup"],
    kind: "video",
    source: makeupSkinVideo,
    poster: makeupSkinCover,
    alt: "Makeup and skincare video featuring AJ.",
  },
  {
  id: "hero-image-2",
  title: "The beauty edit",
  categories: ["Skincare & Makeup"],
  kind: "image",
  source: hero2,
  alt: "Beauty and lifestyle portrait.",
},
{
  id: "hero-image-3",
  title: "The skincare story",
  categories: ["Skincare & Makeup"],
  kind: "image",
  source: hero3,
  alt: "Skincare and beauty portrait.",
},
{
  id: "hero-image-4",
  title: "Cafe moments",
  categories: ["Aesthetic Cafes"],
  kind: "image",
  source: hero4,
  alt: "Aesthetic cafe lifestyle portrait.",
},
{
  id: "hero-image-5",
  title: "The lifestyle edit",
  categories: ["Lux Lifestyle & Travel"],
  kind: "image",
  source: hero5,
  alt: "Luxury lifestyle portrait.",
},
];

export function filterPortfolio(
  projects: readonly PortfolioProject[],
  filter: PortfolioFilter,
): PortfolioProject[] {
  if (filter === "All") return [...projects];

  return projects.filter((project) => project.categories.includes(filter));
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
