import { getTranslations } from "next-intl/server";

export async function Ticker({ hidden = false }: { hidden?: boolean }) {
  const t = await getTranslations();
  const line = t("ticker");

  return (
    <div className="ticker" aria-hidden={hidden ? true : undefined}>
      {hidden ? null : <p className="sr-only">{line}</p>}
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="ticker-group" key={copy}>
            {Array.from({ length: 6 }, (_, index) => (
              <span key={index}>{line}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
