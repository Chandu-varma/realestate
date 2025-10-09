import type { LucideIcon } from "lucide-react";

export type NavLink = {
  href: string;
  label: string;
};

export type Service = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  benefits: string[];
  icon: LucideIcon;
  image: string;
  imageHint: string;
};

export type Doctor = {
  name: string;
  specialty: string;
  bio: string;
  image: string;
  imageHint: string;
};

export type Review = {
  name: string;
  quote: string;
  rating: number;
};
