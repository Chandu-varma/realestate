import type { LucideIcon } from "lucide-react";

export type NavLink = {
  href: string;
  label: string;
};

export type Project = {
  slug: string;
  name: string;
  location: string;
  approval: string;
  banner: string;
  siteMap: string;
  locationMap: string;
  album: string[];
  brochureUrl: string;
  status: "current" | "upcoming";
  description: string;
  details: {
    totalArea: string;
    plotSizes: string;
    amenities: string[];
  }
};

export type PlotType = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  imageHint: string;
}
