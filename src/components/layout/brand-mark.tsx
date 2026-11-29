import Image from "next/image";
import { BRAND } from "@/constants/brand";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  priority?: boolean;
  title?: string;
}

export function BrandMark({
  className,
  priority = false,
  title = BRAND.name,
}: BrandMarkProps) {
  return (
    <Image
      src={BRAND.assets.symbol}
      alt={title}
      title={title}
      width={333}
      height={424}
      priority={priority}
      className={cn("h-9 w-auto", className)}
    />
  );
}