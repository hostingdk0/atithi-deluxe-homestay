import {
  Cctv,
  Droplets,
  GlassWater,
  Snowflake,
  Wifi,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  wifi: Wifi,
  ac: Snowflake,
  "hot-water": Droplets,
  "drinking-water": GlassWater,
  cctv: Cctv,
};

export function AmenityIcon({
  id,
  className = "h-5 w-5",
}: {
  id: string;
  className?: string;
}) {
  const Icon = icons[id] ?? Wifi;
  return <Icon className={className} strokeWidth={1.7} aria-hidden="true" />;
}
