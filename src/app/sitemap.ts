import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { attractions } from "@/config/attractions";
import { galleryItems } from "@/config/gallery";
import { rooms } from "@/config/rooms";
import { productionSiteUrl, siteConfig } from "@/config/site";

function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${productionSiteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");

  const lastModified = new Date();
  const pageImages = [
    siteConfig.ogImage,
    ...rooms.map((room) => room.image.src),
    ...galleryItems.map((item) => item.image.src),
    ...attractions.map((item) => item.image.src),
  ];

  return [
    {
      url: `${productionSiteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [...new Set(pageImages.map(absoluteUrl))],
      videos: [
        {
          title: `${siteConfig.name} near the Statue of Unity`,
          thumbnail_loc: absoluteUrl(siteConfig.ogImage),
          description: siteConfig.description,
          player_loc: `https://www.youtube.com/embed/${siteConfig.youtubeVideoId}`,
        },
      ],
    },
  ];
}
