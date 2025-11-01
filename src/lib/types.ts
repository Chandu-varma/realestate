import type { LucideIcon } from "lucide-react";

export type NavLink = {
  href: string;
  label: string;
};

type Amenity = {
  name: string;
  icon: LucideIcon;
}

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
  status: "current" | "upcoming" | "past";
  description: string;
  details: {
    plotSizes: string;
    amenities: Amenity[];
    investment: string[];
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

export type TimelineEvent = {
  year: number;
  event: string;
  icon: LucideIcon;
}
