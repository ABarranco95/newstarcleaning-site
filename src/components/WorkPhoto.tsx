import Image from "next/image";
import type { RealWorkPhoto } from "@/lib/realWorkPhotos";

interface WorkPhotoProps {
  photo: RealWorkPhoto;
  caption?: string;
  hero?: boolean;
  variant?: "detail" | "choice";
  onDark?: boolean;
}

export default function WorkPhoto({
  photo,
  caption,
  hero = false,
  variant = "detail",
  onDark = false,
}: WorkPhotoProps) {
  const frameClasses = hero
    ? "relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-[var(--radius-lg,14px)] border"
    : "relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg,14px)] border";

  return (
    <figure className="m-0 min-w-0" data-work-photo={hero ? "hero" : "detail"}>
      <div
        className={`${frameClasses} ${
          onDark ? "border-white/15 bg-[#0E2A4D]" : "border-[#E0E4EA] bg-[#F1F3F5]"
        }`}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          preload={hero}
          fetchPriority={hero ? "high" : undefined}
          loading={hero ? undefined : "lazy"}
          decoding="async"
          sizes={
            hero
              ? "(min-width: 1024px) 530px, (min-width: 640px) 90vw, 100vw"
              : variant === "choice"
                ? "(min-width: 1152px) 350px, (min-width: 768px) 33vw, 100vw"
                : "(min-width: 1024px) 530px, (min-width: 768px) 50vw, 100vw"
          }
          className="object-cover"
        />
      </div>
      <figcaption className="ns-sr">{caption ?? photo.caption}</figcaption>
    </figure>
  );
}
