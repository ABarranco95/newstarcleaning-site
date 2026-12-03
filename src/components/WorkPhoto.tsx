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
  hero = false,
  variant = "detail",
}: WorkPhotoProps) {
  return (
    <figure className="min-w-0" data-work-photo={hero ? "hero" : "detail"}>
      <div
        className={
          hero
            ? "relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] border border-hairline lg:aspect-[4/5]"
            : "relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] border border-hairline"
        }
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          preload={hero}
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
    </figure>
  );
}
