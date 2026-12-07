import { images } from "@/config/images";

export const galleryFilters = [
  { id: "homestay", label: "Our Homestay" },
  { id: "destination", label: "Explore Ekta Nagar" },
] as const;

export type GalleryCategory = (typeof galleryFilters)[number]["id"];

export const galleryItems = [
  {
    id: "exterior",
    category: "homestay" as const,
    title: "Property exterior",
    image: images.propertyExterior,
  },
  {
    id: "dual",
    category: "homestay" as const,
    title: "Dual sharing room — illustrative",
    image: images.dualSharing,
  },
  {
    id: "quad",
    category: "homestay" as const,
    title: "Quad sharing room — illustrative",
    image: images.quadSharing,
  },
  {
    id: "interior",
    category: "homestay" as const,
    title: "Property interiors",
    image: images.propertyInterior,
  },
  {
    id: "spaces",
    category: "homestay" as const,
    title: "Homestay spaces",
    image: images.propertyCommon,
  },
  {
    id: "sou",
    category: "destination" as const,
    title: "Statue of Unity",
    image: images.statuePortrait,
  },
  {
    id: "narmada",
    category: "destination" as const,
    title: "Narmada River",
    image: images.statueNarmada,
  },
  {
    id: "flowers",
    category: "destination" as const,
    title: "Valley of Flowers",
    image: images.statueLawns,
  },
  {
    id: "safari",
    category: "destination" as const,
    title: "Jungle Safari wildlife",
    image: images.jungleSafari,
  },
  {
    id: "glow",
    category: "destination" as const,
    title: "Unity Glow Garden evenings",
    image: images.statueNight,
  },
  {
    id: "dam",
    category: "destination" as const,
    title: "Sardar Sarovar Dam",
    image: images.sardarSarovarDam,
  },
  {
    id: "valley-view",
    category: "destination" as const,
    title: "Statue of Unity valley view",
    image: images.statueLandscape,
  },
];
