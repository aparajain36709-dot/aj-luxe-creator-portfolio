import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AJ.UGC — Beauty, Cafes & Luxury Lifestyle" },
      {
        name: "description",
        content:
          "Short-form UGC by AJ, a Jaipur-based creator for skincare, makeup, aesthetic cafes, and luxury lifestyle brands.",
      },
      { property: "og:title", content: "AJ.UGC — Beauty, Cafes & Luxury Lifestyle" },
      {
        property: "og:description",
        content:
          "Short-form UGC by AJ, a Jaipur-based creator for skincare, makeup, aesthetic cafes, and luxury lifestyle brands.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});
