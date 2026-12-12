import manifest from "@/config/image-manifest.json";

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
  placeholder?: boolean;
  illustrative?: boolean;
  credit?: string;
  license?: string;
  source?: string;
};

export const images = manifest as {
  [K in keyof typeof manifest]: ImageAsset;
};
