import { homeEditorial, portfolio } from "@/content/portfolio";

export const sharingTitle = `${portfolio.name} — ${portfolio.title}`;
export const sharingDescription = `${portfolio.headline.firstLine} ${portfolio.headline.emphasis} ${homeEditorial.heroDescription}`;
export const sharingImage = {
  url: new URL("/share-image", portfolio.siteUrl).href,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: `${portfolio.name}: ${portfolio.headline.firstLine} ${portfolio.headline.emphasis}`,
};
