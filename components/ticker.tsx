import { bannerLine } from "@/lib/banner";

export function Ticker({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="ticker" aria-hidden={hidden ? true : undefined}>
      {hidden ? null : <p className="sr-only">{bannerLine}</p>}
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="ticker-group" key={copy}>
            {Array.from({ length: 6 }, (_, index) => (
              <span key={index}>{bannerLine}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
