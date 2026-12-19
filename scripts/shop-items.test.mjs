import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const items = readFileSync(new URL("../lib/shop-items.ts", import.meta.url), "utf8");
const af = readFileSync(new URL("../lib/shop-copy-af.ts", import.meta.url), "utf8");

test("the supplier marketplace is not in the shop", () => {
  assert.equal(items.includes("supplier-marketplace"), false);
  assert.equal(af.includes("supplier-marketplace"), false);
  assert.equal(af.includes("Verskaffersmark"), false);
});

test("the old player development item is not in the shop", () => {
  assert.equal(items.includes("player-development-app"), false);
  assert.equal(af.includes("player-development-app"), false);
  assert.equal(items.includes("sport-management-talent-agency"), true);
  assert.equal(af.includes("sport-management-talent-agency"), true);
  assert.equal(/Badger Sports|SA Badger/i.test(items + af), false);
});

test("the complete business tile points at its business page", () => {
  assert.equal(items.includes('business_page: "/business/complete-business-system"'), true);
  assert.equal(items.includes("one desktop app"), false);
});

test("the company tile points at its business page", () => {
  assert.equal(items.includes('business_page: "/business/company-management-system"'), true);
  assert.equal(items.includes('name: "Company management system"'), true);
});

test("the furniture tile points at the pilot business page", () => {
  assert.equal(items.includes('name: "Furniture supplier search"'), true);
  assert.equal(items.includes('business_page: "/business/furniture-supplier-search"'), true);
  assert.equal(items.includes("player-development-app"), false);
});

test("the industrial catalogue tile points at its business page", () => {
  assert.equal(items.includes('business_page: "/business/industrial-catalogue"'), true);
  assert.equal(items.includes('slug: "company-product-catalogue"'), false);
  assert.equal(af.includes("company-product-catalogue"), false);
});

test("the branded storefront tile points at its business page", () => {
  assert.equal(items.includes('business_page: "/business/branded-storefront-app"'), true);
  assert.equal(items.includes('slug: "branded-storefront-app"'), true);
});

test("the town directory tile points at its business page", () => {
  assert.equal(items.includes('business_page: "/business/town-business-directory"'), true);
  assert.equal(items.includes('slug: "town-business-directory"'), true);
});

test("the school community tile points at its business page", () => {
  assert.equal(items.includes('business_page: "/business/school-community-app"'), true);
  assert.equal(items.includes('slug: "school-community-app"'), true);
});

test("the bookkeeping tile points at its business page", () => {
  assert.equal(items.includes('business_page: "/business/bookkeeping-system"'), true);
  assert.equal(items.includes('slug: "bookkeeping-system"'), true);
  assert.equal(items.includes("TEEZ"), false);
});

test("the social posting tile points at its business page", () => {
  assert.equal(items.includes('business_page: "/business/social-posting-and-lead-system"'), true);
  assert.equal(items.includes('slug: "social-posting-and-lead-system"'), true);
});

test("the sport academy tile points at its business page", () => {
  assert.equal(items.includes('business_page: "/business/sport-management-talent-agency"'), true);
  assert.equal(items.includes('slug: "sport-management-talent-agency"'), true);
});

test("the sluber tile is the only owner and replaces the old services tile", () => {
  assert.equal(items.includes('slug: "sluber"'), true);
  assert.equal(items.includes('business_page: "/business/sluber"'), true);
  assert.equal(items.includes('name: "Sluber"'), true);
  assert.equal(items.includes("on-demand-local-services"), false);
  assert.equal(af.includes("on-demand-local-services"), false);
});

test("the vector agents tile is first and memorial bloom stays last", () => {
  assert.equal(items.includes('slug: "vector-agents"'), true);
  assert.equal(items.includes('business_page: "/business/vector-agents"'), true);
  assert.equal(items.includes('name: "Vector agents"'), true);
  const orders = [...items.matchAll(/sort_order: (\d+)/g)].map((match) => Number(match[1]));
  assert.equal(orders[0], 0);
  assert.equal(orders[orders.length - 1], 14);
});

test("the salon tile sits just before birdiebook, birdiebook just before sluber, and memorial bloom last", () => {
  assert.equal(items.includes('slug: "salon-booking"'), true);
  assert.equal(items.includes('business_page: "/business/salon-booking"'), true);
  assert.equal(items.includes('name: "Hair and Beauty Salon Booking & Admin Systems"'), true);
  const orders = [...items.matchAll(/sort_order: (\d+)/g)].map((match) => Number(match[1]));
  assert.equal(orders[orders.length - 4], 11);
  assert.equal(orders[orders.length - 3], 12);
  assert.equal(orders[orders.length - 2], 13);
  assert.equal(orders[orders.length - 1], 14);
});

test("the memorial bloom tile is last and named with permission", () => {
  assert.equal(items.includes('slug: "memorial-bloom"'), true);
  assert.equal(items.includes('business_page: "/business/memorial-bloom"'), true);
  assert.equal(items.includes('name: "Memorial Bloom - Rest with Dignity"'), true);
  assert.equal(af.includes("Memorial Bloom - Rus met Waardigheid"), true);
  assert.equal(items.includes("named_with_permission: true"), true);
});

test("the shop list has 15 items and every apply switch is off", () => {
  const slugs = [...items.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);
  assert.equal(slugs.length, 15);
  assert.equal(new Set(slugs).size, 15);
  const orders = [...items.matchAll(/sort_order: (\d+)/g)].map((match) => Number(match[1]));
  assert.deepEqual(orders, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  assert.equal([...items.matchAll(/apply_enabled: true/g)].length, 0);
  assert.equal([...items.matchAll(/apply_enabled: false/g)].length, 15);
});
