import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  compatibilityCopy,
  compatibilityQuestions,
  COMPATIBILITY_SLUGS,
  emptyScores,
  resolveCompatibility,
  scoreCompatibility,
} from "../lib/compatibility.ts";

const shop = readFileSync(new URL("../lib/shop-items.ts", import.meta.url), "utf8");
const shopAf = readFileSync(new URL("../lib/shop-copy-af.ts", import.meta.url), "utf8");

test("the draft shop list has 15 businesses in order", () => {
  assert.equal(COMPATIBILITY_SLUGS.length, 15);
  assert.equal(COMPATIBILITY_SLUGS[0], "vector-agents");
  assert.equal(COMPATIBILITY_SLUGS[14], "memorial-bloom");
});

test("English and Afrikaans stay in separate question sets", () => {
  assert.equal(compatibilityQuestions.en.length, 10);
  assert.equal(compatibilityQuestions.af.length, 10);
  assert.equal(
    compatibilityQuestions.en[0].prompt,
    "What kind of work feels most like you?",
  );
  assert.equal(
    compatibilityQuestions.af[0].prompt,
    "Watter soort werk voel die meeste soos jy?",
  );
  assert.equal(compatibilityCopy.en.disclaimer, "This is not a promise of income.");
  assert.equal(
    compatibilityCopy.af.disclaimer,
    "Dit is nie 'n belofte van inkomste nie.",
  );
  assert.equal(compatibilityCopy.en.count, "{n} of {total}");
  assert.equal(compatibilityCopy.af.count, "{n} van {total}");
  for (let i = 0; i < 10; i += 1) {
    assert.equal(
      compatibilityQuestions.en[i].options.length,
      compatibilityQuestions.af[i].options.length,
    );
    compatibilityQuestions.en[i].options.forEach((option, optionIndex) => {
      assert.deepEqual(
        option.businesses,
        compatibilityQuestions.af[i].options[optionIndex].businesses,
      );
    });
  }
});

test("shop names used on the result exist in both languages", () => {
  assert.equal(shop.includes('name: "Vector agents"'), true);
  assert.equal(shop.includes('name: "Furniture supplier search"'), true);
  assert.equal(
    shop.includes('name: "Hair and Beauty Salon Booking & Admin Systems"'),
    true,
  );
  assert.equal(shop.includes('tile_badge: "1 owner only"'), true);
  assert.equal(shop.includes('tile_badge: "Multiple areas"'), true);
  assert.equal(shopAf.includes('name: "Vector-agente"'), true);
  assert.equal(shopAf.includes('tile_badge: "1 eienaar"'), true);
  assert.equal(shopAf.includes('tile_badge: "Baie areas"'), true);
});

test("each chosen answer adds one point to every listed business", () => {
  assert.equal(scoreCompatibility("en", [0, 0, 1, 0, 0, 2, 4, 0, 0, 4]), "vector-agents");
  assert.equal(scoreCompatibility("af", [0, 0, 1, 0, 0, 2, 4, 0, 0, 4]), "vector-agents");
});

test("a unique top score is the match", () => {
  const scores = emptyScores();
  scores["vector-agents"] = 4;
  scores.birdiebook = 2;
  assert.equal(resolveCompatibility(scores, []), "vector-agents");
});

test("a tie is decided by the last question that names only one tied business", () => {
  assert.equal(scoreCompatibility("en", [3, 4, 2, 0, 1, 2, 2, 4, 0, 0]), "sluber");
  assert.equal(scoreCompatibility("af", [3, 4, 2, 0, 1, 2, 2, 4, 0, 0]), "sluber");
});

test("if the last naming question still names more than one tied business, an earlier question narrows it", () => {
  const scores = emptyScores();
  scores.birdiebook = 3;
  scores["memorial-bloom"] = 3;
  const chosen = [
    ["birdiebook", "memorial-bloom"],
    [],
    [],
    [],
    ["birdiebook"],
    [],
    [],
    [],
    [],
    ["birdiebook", "memorial-bloom"],
  ];
  assert.equal(resolveCompatibility(scores, chosen), "birdiebook");
});

test("if questions never narrow a remaining tie, the first shop-list business wins", () => {
  const scores = emptyScores();
  scores["vector-agents"] = 2;
  scores["furniture-supplier-search"] = 2;
  const chosen = [
    ["vector-agents", "furniture-supplier-search"],
    ["vector-agents", "furniture-supplier-search"],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
  ];
  assert.equal(resolveCompatibility(scores, chosen), "vector-agents");
});
