import manifest from "@/config/image-manifest.json";

export const images = manifest;

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
  placeholder?: boolean;
  illustrative?: boolean;
};
