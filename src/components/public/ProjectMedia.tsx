import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/types/project";

type ProjectMediaProps = {
  image?: ProjectImage;
  placeholderLabel: string;
  sizes: string; // tells the browser how wide the image will be on screen
  priority?: boolean; // true only for the image at the top of the page
  className?: string;
};

// Shows a real image when there is one, otherwise a neutral placeholder.
export function ProjectMedia({
  image,
  placeholderLabel,
  sizes,
  priority = false,
  className,
}: ProjectMediaProps) {
  return (
    // "relative" is required: next/image with "fill" sizes itself to
    // fill its nearest positioned parent.
    <div
      className={cn(
        "relative aspect-video overflow-hidden rounded-md border border-border bg-surface",
        className,
      )}
    >
      {image?.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        // text-foreground (not text-muted): the muted grey on this slightly
        // darker background is too faint to meet the 4.5:1 contrast rule.
        <div className="flex h-full items-center justify-center p-4 text-center font-mono text-xs text-foreground">
          {placeholderLabel}
        </div>
      )}
    </div>
  );
}