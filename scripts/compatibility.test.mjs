import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  compatibilityCopy,
  compatibilityQuestions,
  COMPATIBILITY_SLUGS,
  emptyScores,
  percentForScore,
  rankAnswers,
  rankCompatibility,
  scoreAnswers,
  SELLING_SLUGS,
} from "../lib/compatibility.ts";

const shop = readFileSync(new URL("../lib/shop-items.ts", import.meta.url), "utf8");
const shopAf = readFileSync(new URL("../lib/shop-copy-af.ts", import.meta.url), "utf8");

test("the shop list has 15 businesses in order", () => {
  assert.equal(COMPATIBILITY_SLUGS.length, 15);
  assert.equal(COMPATIBILITY_SLUGS[0], "vector-agents");
  assert.equal(COMPATIBILITY_SLUGS[14], "memorial-bloom");
});

test("English questions match the approved rewrite and stay separate from Afrikaans", () => {
  assert.equal(compatibilityQuestions.en.length, 10);
  assert.equal(compatibilityQuestions.af.length, 10);
  assert.equal(compatibilityQuestions.en[0].prompt, "How do you feel about selling?");
  assert.equal(
    compatibilityQuestions.en[1].prompt,
    "How do you feel about speaking with a client on the phone?",
  );
  assert.equal(compatibilityQuestions.en[0].options[0].text, "I am happy to sell");
  assert.equal(
    compatibilityQuestions.en[0].options[2].text,
    "I definitely do not want to sell",
  );
  assert.equal(
    compatibilityQuestions.en[1].options[2].text,
    "I definitely do not want to speak with clients on the phone",
  );
  const englishText = compatibilityQuestions.en
    .flatMap((question) => [question.prompt, ...question.options.map((option) => option.text)])
    .join("\n");
  assert.equal(/going to see clients|see clients/i.test(englishText), false);
  assert.equal(compatibilityCopy.en.disclaimer, "This is not a promise of income.");
  assert.equal(
    compatibilityCopy.af.disclaimer,
    "Dit is nie 'n belofte van inkomste nie.",
  );
  for (let i = 0; i < 10; i += 1) {
    assert.equal(
      compatibilityQuestions.en[i].options.length,
      compatibilityQuestions.af[i].options.length,
    );
    compatibilityQuestions.en[i].options.forEach((option, optionIndex) => {
      assert.deepEqual(
        option.points,
        compatibilityQuestions.af[i].options[optionIndex].points,
      );
      assert.equal(option.text.includes("Vector"), false);
    });
  }
});

test("shop card pictures use the existing -600 files", () => {
  assert.equal(shop.includes('return image.replace(/\\.webp$/, "-600.webp");'), true);
  assert.equal(shop.includes('image: "/shop/01-multi-supplier.webp"'), true);
  assert.equal(shop.includes('image: "/shop/00-vector-agents.jpg"'), true);
  assert.equal(shop.includes('image: "/shop/17-memorial-bloom.jpg"'), true);
});

test("shop names used on the result exist in both languages", () => {
  assert.equal(shop.includes('name: "Vector agents"'), true);
  assert.equal(shop.includes('tile_badge: "1 owner only"'), true);
  assert.equal(shop.includes('tile_badge: "Multiple areas"'), true);
  assert.equal(shopAf.includes('name: "Vector-agente"'), true);
  assert.equal(shopAf.includes('tile_badge: "1 eienaar"'), true);
  assert.equal(shopAf.includes('tile_badge: "Baie areas"'), true);
});

test("approved scoring includes the negative selling points", () => {
  const happy = scoreAnswers("en", [0, 0, 2, 0, 0, 0, 0, 3, 0, 0]);
  assert.equal(happy["vector-agents"], 2 + 2 + 1 + 3 + 2 + 1 + 2);
  const refuse = scoreAnswers("en", [2, 2, 0, 0, 0, 0, 0, 0, 0, 0]);
  assert.equal(refuse["vector-agents"], -4 + -4 + 3 + 2 + -3 + 1 + 2);
  assert.equal(refuse.birdiebook, 0);
});

test("percent scaling maps the highest score to 100 and the lowest to 50", () => {
  assert.equal(percentForScore(10, 2, 10), 100);
  assert.equal(percentForScore(2, 2, 10), 50);
  assert.equal(percentForScore(6, 2, 10), 75);
  const scores = emptyScores();
  for (const slug of COMPATIBILITY_SLUGS) scores[slug] = 2;
  scores["vector-agents"] = 10;
  scores.birdiebook = 6;
  const ranked = rankCompatibility(scores);
  assert.equal(ranked[0].slug, "vector-agents");
  assert.equal(ranked[0].percent, 100);
  assert.equal(ranked.find((item) => item.slug === "birdiebook")?.percent, 75);
  assert.equal(ranked.find((item) => item.slug === "sluber")?.percent, 50);
});

test("if every score is equal, all 15 businesses show 100%", () => {
  const ranked = rankCompatibility(emptyScores());
  assert.equal(ranked.length, 15);
  assert.deepEqual(
    ranked.map((item) => item.slug),
    [...COMPATIBILITY_SLUGS],
  );
  assert.equal(ranked.every((item) => item.percent === 100), true);
});

test("tied scores keep the existing shop list order", () => {
  const scores = emptyScores();
  scores["furniture-supplier-search"] = 4;
  scores["vector-agents"] = 4;
  scores.birdiebook = 1;
  const ranked = rankCompatibility(scores);
  assert.equal(ranked[0].slug, "vector-agents");
  assert.equal(ranked[1].slug, "furniture-supplier-search");
});

test("a person who definitely does not want to sell ranks selling businesses lower", () => {
  const ranked = rankAnswers("en", [2, 2, 0, 1, 1, 2, 3, 0, 2, 1]);
  const sellingRanks = ranked
    .map((item, index) => ({ ...item, rank: index }))
    .filter((item) => SELLING_SLUGS.includes(item.slug));
  const otherRanks = ranked
    .map((item, index) => ({ ...item, rank: index }))
    .filter((item) => !SELLING_SLUGS.includes(item.slug));
  const worstSelling = Math.max(...sellingRanks.map((item) => item.rank));
  const bestOther = Math.min(...otherRanks.map((item) => item.rank));
  assert.equal(bestOther < worstSelling, true);
  assert.equal(
    sellingRanks.every((selling) =>
      otherRanks.every((other) => other.score > selling.score),
    ),
    true,
  );
});
