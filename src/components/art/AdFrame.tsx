import { adArtUri } from "./ad-art";
import { cn } from "@/lib/utils";

type Props = {
  slug: string;
  title: string;
  className?: string;
  withText?: boolean;
  eager?: boolean;
};

/** A 9:16 advertising frame showing one spec concept's key visual. */
export function AdFrame({ slug, title, className, withText = false, eager = false }: Props) {
  return (
    <div className={cn("relative aspect-[9/16] overflow-hidden bg-surface", className)}>
      <img
        src={adArtUri(slug, withText)}
        alt={`${title} — spec advertisement key visual`}
        width={540}
        height={960}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
