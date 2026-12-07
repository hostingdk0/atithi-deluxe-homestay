"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";

export function HeroVideo() {
  const poster = images.statueLandscape;
  const [reduceMotion, setReduceMotion] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setTimeout(() => setShowVideo(true), 400);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  const embed = `https://www.youtube.com/embed/${siteConfig.youtubeVideoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${siteConfig.youtubeVideoId}&playsinline=1&rel=0&fs=0&disablekb=1&modestbranding=1&iv_load_policy=3&cc_load_policy=0`;

  return (
    <div className="enter-fade absolute inset-0 overflow-hidden">
      <Image
        src={poster.src}
        alt={poster.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {showVideo && !reduceMotion ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <iframe
            src={embed}
            title="Statue of Unity destination video"
            allow="autoplay; encrypted-media"
            tabIndex={-1}
            className="absolute left-1/2 top-1/2 aspect-video h-[140%] min-h-[140%] w-[250%] min-w-[180%] -translate-x-1/2 -translate-y-1/2 border-0"
          />
        </div>
      ) : null}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(25,27,30,0.72)_0%,rgba(36,38,42,0.5)_55%,rgba(25,27,30,0.34)_100%)]" />
    </div>
  );
}
