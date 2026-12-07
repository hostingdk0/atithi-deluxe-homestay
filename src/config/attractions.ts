import { images } from "@/config/images";

export const attractions = [
  {
    id: "statue-of-unity",
    name: "Statue of Unity",
    description:
      "Discover the iconic monument dedicated to Sardar Vallabhbhai Patel, surrounded by the scenic Narmada valley.",
    image: images.statueClose,
    mapsQuery: "Statue of Unity, Ekta Nagar, Gujarat",
  },
  {
    id: "valley-of-flowers",
    name: "Valley of Flowers",
    description:
      "Explore colourful landscaped gardens and enjoy beautiful natural surroundings.",
    image: images.statueLawns,
    mapsQuery: "Valley of Flowers, Statue of Unity, Ekta Nagar",
  },
  {
    id: "jungle-safari",
    name: "Sardar Patel Zoological Park — Jungle Safari",
    description:
      "Discover a variety of wildlife and birds at one of Ekta Nagar's popular family attractions.",
    image: images.jungleSafari,
    mapsQuery: "Sardar Patel Zoological Park Jungle Safari, Ekta Nagar",
  },
  {
    id: "unity-glow-garden",
    name: "Unity Glow Garden",
    description:
      "Experience colourful illuminated installations and an enchanting evening atmosphere.",
    image: images.statueNight,
    mapsQuery: "Unity Glow Garden, Ekta Nagar, Gujarat",
  },
  {
    id: "sardar-sarovar-dam",
    name: "Sardar Sarovar Dam",
    description:
      "Enjoy scenic views of the remarkable dam and surrounding Narmada landscape.",
    image: images.sardarSarovarDam,
    mapsQuery: "Sardar Sarovar Dam, Kevadiya, Gujarat",
  },
  {
    id: "cactus-butterfly-garden",
    name: "Cactus and Butterfly Garden",
    description:
      "Explore unique plant collections and the colourful world of butterflies.",
    image: images.cactusGarden,
    mapsQuery: "Cactus Garden, Statue of Unity, Ekta Nagar",
  },
] as const;
