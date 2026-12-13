import Image from "next/image";
import { MarketCallOrText } from "@/components/MarketPhone";
import type { RealWorkPhoto } from "@/lib/realWorkPhotos";

interface PriceCtaBandProps {
  photo: RealWorkPhoto;
  line: string;
  phoneLocation: string;
  quoteHref?: string;
}

export default function PriceCtaBand({ photo, line, phoneLocation, quoteHref = "#quote" }: PriceCtaBandProps) {
  return (
    <section className="ns-moon-haze site-price-band">
      <div className="home-wrap">
        <div className="ns-closing-sheet site-price-band-inner">
          <figure data-work-photo="detail" className="site-price-band-photo">
            <div className="site-price-band-frame ns-scroll-media">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                decoding="async"
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </figure>
          <div className="site-price-band-copy">
            <h2>Ready for a firm flat-rate quote?</h2>
            <p>{line}</p>
            <div className="site-actions">
              <a href={quoteHref} className="home-button">
                Get a quote
              </a>
              <span>
                <MarketCallOrText location={phoneLocation} className="home-text-link" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
