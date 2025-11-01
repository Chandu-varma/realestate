import { Building, Home, LandPlot, Map, FileDown } from "lucide-react";
import type { NavLink, Project, PlotType } from "./types";

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Current Projects" },
  { href: "/upcoming-projects", label: "Upcoming Projects" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

export const PROJECTS: Project[] = [
  {
    slug: "skyview-township",
    name: "SkyView Township",
    location: "Guntur",
    approval: "CRDA Approved",
    banner: "project-skyview-banner",
    siteMap: "map-project1-sitemap",
    locationMap: "map-project1-location",
    album: ["project-skyview-1", "project-skyview-2", "project-skyview-3"],
    brochureUrl: "/assets/brochures/project1.pdf",
    status: "current",
    description: "A premium gated community with state-of-the-art amenities and lush green spaces. Perfect for building your dream home.",
    details: {
      totalArea: "50 Acres",
      plotSizes: "150, 200, 240 Sq. Yds.",
      amenities: ["Clubhouse", "Swimming Pool", "Gym", "Children's Park", "24/7 Security"],
    }
  },
  {
    slug: "green-valley-plots",
    name: "Green Valley Plots",
    location: "Vijayawada",
    approval: "CRDA Approved",
    banner: "project-greenvalley-banner",
    siteMap: "map-project2-sitemap",
    locationMap: "map-project2-location",
    album: ["project-greenvalley-1", "project-greenvalley-2"],
    brochureUrl: "/assets/brochures/project2.pdf",
    status: "current",
    description: "Nestled in nature, Green Valley offers serene living with excellent connectivity to the city.",
     details: {
      totalArea: "35 Acres",
      plotSizes: "166, 200 Sq. Yds.",
      amenities: ["Landscaped Gardens", "Jogging Track", "Avenue Plantation", "Gated Community"],
    }
  },
  {
    slug: "lakefront-villas",
    name: "Lakefront Villas",
    location: "Amaravati",
    approval: "Under Development",
    banner: "project-lakefront-banner",
    siteMap: "map-project3-sitemap",
    locationMap: "map-project3-location",
    album: ["project-lakefront-1", "project-lakefront-2"],
    brochureUrl: "/assets/brochures/project3.pdf",
    status: "upcoming",
    description: "Experience luxury living with breathtaking lake views. These exclusive villas offer a perfect blend of modern architecture and natural beauty.",
     details: {
      totalArea: "20 Acres",
      plotSizes: "4BHK & 5BHK Villas",
      amenities: ["Private Lake Access", "Infinity Pool", "Smart Home Features", "Exclusive Clubhouse"],
    }
  },
  {
    slug: "riverside-layouts",
    name: "Riverside Layouts",
    location: "Rajahmundry",
    approval: "Planning Stage",
    banner: "project-riverside-banner",
    siteMap: "map-project4-sitemap",
    locationMap: "map-project4-location",
    album: ["project-riverside-1"],
    brochureUrl: "/assets/brochures/project4.pdf",
    status: "upcoming",
    description: "A promising new layout development along the scenic riverfront, offering a peaceful and picturesque living environment.",
    details: {
      totalArea: "40 Acres",
      plotSizes: "Varying sizes",
      amenities: ["Riverfront Park", "Cycling Tracks", "Community Hall"],
    }
  }
];

export const PLOT_TYPES: PlotType[] = [
  {
    slug: "open-plots",
    title: "Open Plots",
    description: "CRDA & DTCP approved plots, ideal for investment or building your custom home.",
    icon: LandPlot,
    image: "type-open-plots",
    imageHint: "empty land plot"
  },
  {
    slug: "layouts",
    title: "Gated Community Layouts",
    description: "Secure, well-planned layouts with complete infrastructure and amenities.",
    icon: Map,
    image: "type-layouts",
    imageHint: "residential layout"
  },
  {
    slug: "apartments",
    title: "Apartments",
    description: "Modern, high-rise apartments in prime urban locations. (Coming Soon)",
    icon: Building,
    image: "type-apartments",
    imageHint: "apartment building"
  },
];
