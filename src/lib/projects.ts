import branding from "@/assets/work-branding.jpg";
import branding2 from "@/assets/work-branding-2.jpg";
import packaging from "@/assets/work-packaging.jpg";
import social from "@/assets/work-social.jpg";
import motion from "@/assets/work-motion.jpg";
import web from "@/assets/work-web.jpg";
import threed from "@/assets/work-3d.jpg";

export const CATEGORIES = [
  "Branding",
  "Packaging",
  "Social Media",
  "Motion",
  "Web Graphics",
  "3D Mockups",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Project = {
  id: string;
  title: string;
  category: Category;
  year: string;
  client: string;
  image: string;
  description: string;
  scope: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "noir-identity",
    title: "Noir Identity System",
    category: "Branding",
    year: "2025",
    client: "Confidential",
    image: branding,
    description:
      "A monochrome identity system built around restraint — deep crimson accents on matte black, with custom wordmark and stationery suite.",
    scope: ["Logo", "Wordmark", "Stationery", "Guidelines"],
  },
  {
    id: "obsidian-pack",
    title: "Obsidian Packaging",
    category: "Packaging",
    year: "2025",
    client: "Branium",
    image: packaging,
    description:
      "Premium dark packaging for a luxury accessories line — soft-touch matte board with blind deboss and red foil details.",
    scope: ["Structural", "Print", "Production"],
  },
  {
    id: "feed-architecture",
    title: "Feed Architecture",
    category: "Social Media",
    year: "2025",
    client: "Dark Range",
    image: social,
    description:
      "A 30-post editorial Instagram system built on a strict typographic grid. Bold, loud, but rhythmically composed.",
    scope: ["Templates", "Copy direction", "30 posts"],
  },
  {
    id: "kinetic-frame",
    title: "Kinetic Frame",
    category: "Motion",
    year: "2025",
    client: "Self-initiated",
    image: motion,
    description:
      "A motion study exploring typographic rhythm in glitch and blur. Built in After Effects, rendered in Cinema 4D.",
    scope: ["Direction", "Animation", "Sound"],
  },
  {
    id: "portfolio-web",
    title: "Portfolio Microsite",
    category: "Web Graphics",
    year: "2024",
    client: "Studio Crimson",
    image: web,
    description:
      "Hero illustrations, banners, and section graphics for a dark-themed studio site. Each asset cut for retina and mobile.",
    scope: ["Hero art", "Sectional graphics", "Icons"],
  },
  {
    id: "liquid-form",
    title: "Liquid Form",
    category: "3D Mockups",
    year: "2025",
    client: "Object Studio",
    image: threed,
    description:
      "A series of glossy 3D forms in crimson lacquer. Rendered in Blender with custom HDRI lighting.",
    scope: ["Modeling", "Materials", "Rendering"],
  },
  {
    id: "dark-range-poster",
    title: "Dark Range Poster",
    category: "Branding",
    year: "2024",
    client: "Dark Range",
    image: branding2,
    description:
      "Grunge-textured event poster series — heavy display type, distressed edges, blood-red on black.",
    scope: ["Poster series", "Typography", "Print"],
  },
];

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);
