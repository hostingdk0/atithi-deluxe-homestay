import Image from "next/image";
import { cn } from "@/lib/cn";

export function GoogleLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <Image
      src="/images/brand/google-g.png"
      alt=""
      width={512}
      height={512}
      className={cn("h-5 w-5 object-contain", className)}
      sizes="24px"
      unoptimized
      aria-hidden="true"
    />
  );
}
