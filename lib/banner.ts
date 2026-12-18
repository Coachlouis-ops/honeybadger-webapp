/**
 * The public banner is one approved line.
 * Quote cards stay out until a real quote has permission.
 * A placeholder quote, or a quote without permission, fails the build.
 */
export const bannerLine = "55 systems sold in our first year!";

export type BannerQuote = {
  text: string;
  attribution: string;
  language: "en" | "af";
  placeholder: boolean;
  permission: boolean;
};

export const bannerQuotes: BannerQuote[] = [];

export function assertBannerSafe(quotes: readonly BannerQuote[]) {
  for (const quote of quotes) {
    if (quote.placeholder || quote.permission !== true) {
      throw new Error(
        "Refusing to build: a banner quote is a placeholder or does not have permission.",
      );
    }
  }
}

assertBannerSafe(bannerQuotes);
