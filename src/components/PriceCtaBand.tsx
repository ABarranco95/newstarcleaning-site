import Image from "next/image";
import MarketPhone from "@/components/MarketPhone";
import { business } from "@/lib/business";
import type { RealWorkPhoto } from "@/lib/realWorkPhotos";

interface PriceCtaBandProps {
  photo: RealWorkPhoto;
  line: string;
  phoneLocation: string;
}

export default function PriceCtaBand({ photo, line, phoneLocation }: PriceCtaBandProps) {
  return (
    <section className="site-price-band">
      <div className="site-section site-price-band-inner">
        <figure data-work-photo="detail">
          <div className="site-price-band-frame">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
        </figure>
        <div className="site-price-band-copy">
          <h2>See your price before you book</h2>
          <p>{line}</p>
          <div className="site-actions">
            <a href="#price" className="home-button">
              See your price
            </a>
            <MarketPhone
              location={phoneLocation}
              label={`Call or text ${business.phoneDisplay}`}
              className="home-button-secondary min-h-[44px] rounded-[10px] border-navy text-navy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
