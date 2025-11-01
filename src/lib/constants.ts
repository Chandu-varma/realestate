import { Building, Home, LandPlot, Map, FileDown, GanttChartSquare, Crown, Rocket, Landmark } from "lucide-react";
import type { NavLink, Project, PlotType, TimelineEvent } from "./types";

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/current-projects", label: "Current Projects" },
  { href: "/past-projects", label: "Past Projects" },
  { href: "/future-projects", label: "Future Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

export const CURRENT_PROJECTS: Project[] = [
  {
    slug: "skyview-green-township",
    name: "SkyView Green Township",
    location: "Near Amaravati-Guntur Highway",
    approval: "CRDA/GNT/2025/112",
    banner: "project-skyview-banner",
    siteMap: "map-skyview-sitemap",
    locationMap: "map-skyview-location",
    album: [
      "project-skyview-1", "project-skyview-2", "project-skyview-3", "project-skyview-4",
      "project-skyview-5", "project-skyview-6", "project-skyview-7", "project-skyview-8",
      "project-skyview-9", "project-skyview-10"
    ],
    brochureUrl: "/assets/brochures/skyview-green-township.pdf",
    status: "current",
    description: "A premium gated community with state-of-the-art amenities, located just 15 minutes from Guntur city center. Perfect for building your dream home.",
    details: {
      plotSizes: "150 to 400 sq. yards",
      amenities: [
        { name: "Temple", icon: Landmark },
        { name: "Swimming Pool", icon: Home },
        { name: "Children’s Play Area", icon: Home },
        { name: "Landscaped Gardens", icon: Home },
        { name: "40ft and 60ft BT Roads", icon: Home },
        { name: "Underground Electricity", icon: Home },
        { name: "24x7 Water Facility", icon: Home },
        { name: "Avenue Plantation", icon: Home },
        { name: "Compound Wall & Gate Arch", icon: Home },
        { name: "Yoga Garden", icon: Home },
      ],
      investment: [
        "Located close to Guntur–Amaravati Highway (NH16)",
        "Upcoming IT Hub & Ring Road Project (5 km away)",
        "40–60% expected site value appreciation in the next 3 years",
        "Close to schools, hospitals, and malls",
        "High rental demand and long-term investment stability",
      ]
    }
  }
];

export const PAST_PROJECTS = [
  {
    name: "LakeView Residency",
    completedYear: 2020,
    status: "100% Sold Out",
    appreciation: 45,
    beforeImage: "past-project-1-before",
    afterImage: "past-project-1-after",
    testimonial: "Investing in LakeView Residency was the best decision. The value has doubled in just a few years!",
    client: "S. Rao"
  },
  {
    name: "SunCity Villas",
    completedYear: 2021,
    status: "Avg 45% value increase",
    appreciation: 60,
    beforeImage: "past-project-2-before",
    afterImage: "past-project-2-after",
    testimonial: "The quality and location of SunCity Villas are unmatched. SkyView delivered on all promises.",
    client: "P. Sharma"
  },
  {
    name: "Elite Meadows",
    completedYear: 2023,
    status: "Fully Occupied",
    appreciation: 35,
    beforeImage: "past-project-3-before",
    afterImage: "past-project-3-after",
    testimonial: "Transparent process and excellent customer service. We are happy homeowners at Elite Meadows.",
    client: "A. Khan"
  }
];

export const FUTURE_PROJECTS = [
  {
    name: "Amaravati Heights",
    type: "Luxury Villas",
    launch: "Launching 2026",
    banner: "future-project-1",
    advantages: [
      "Near Guntur Ring Road Expansion Zone",
      "Proximity to new IT park & metro station",
      "Estimated 50% appreciation in 4 years",
    ]
  },
  {
    name: "Riverfront Enclave",
    type: "Plots near Krishna River",
    launch: "Coming Soon",
    banner: "future-project-2",
    advantages: [
      "Scenic river views",
      "Eco-friendly development",
      "High potential for tourism-related growth"
    ]
  },
  {
    name: "Skyline Residency",
    type: "Smart Apartments",
    launch: "Coming Soon",
    banner: "future-project-3",
    advantages: [
      "Located in the heart of Guntur",
      "Integrated smart home technology",
      "Premium amenities and services"
    ]
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { year: 2015, event: "Founded in Guntur", icon: GanttChartSquare },
  { year: 2017, event: "5 Projects Completed", icon: Building },
  { year: 2020, event: "Crossed 1000+ Plot Sales", icon: Crown },
  { year: 2024, event: "Expanded to Vijayawada Suburbs", icon: Rocket },
];
