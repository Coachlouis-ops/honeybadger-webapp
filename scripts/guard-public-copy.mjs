import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const textExtensions = new Set([".ts", ".tsx", ".css", ".json", ".js", ".mjs", ".html"]);
const roots = ["app", "components", "lib", "messages", "public"];

const rules = [
  { name: "placeholder quote 1", pattern: /without digging through paper lists/i },
  { name: "placeholder quote 2", pattern: /storefront app is simple for customers/i },
  { name: "placeholder quote 3", pattern: /leads, sales and invoices now live in one system/i },
  { name: "placeholder quote 4", pattern: /scoring on the day is much calmer/i },
  { name: "placeholder quote 1 af", pattern: /sonder om deur papierlyste/i },
  { name: "placeholder quote 2 af", pattern: /winkel-toepassing is eenvoudig/i },
  { name: "placeholder quote 3 af", pattern: /nie op drie verskillende plekke/i },
  { name: "placeholder quote 4 af", pattern: /telling op die dag is baie rustiger/i },
  { name: "placeholder flag", pattern: /placeholder\s*:\s*true/ },
  { name: "sold status", pattern: /status\s*:\s*["']sold["']/i },
  { name: "sold badge", pattern: />\s*SOLD\s*</ },
  { name: "word AI", pattern: /\bAI\b|\bA\.I\./ },
  { name: "artificial intelligence", pattern: /artificial intelligence/i },
  { name: "machine learning", pattern: /machine learning/i },
  { name: "vector carts", pattern: /vector carts/i },
  { name: "joy furniture", pattern: /joy furniture/i },
  { name: "middelburg", pattern: /middelburg/i },
  { name: "furnisearch", pattern: /furnisearch/i },
  { name: "named product books", pattern: /honey badger books/i },
  { name: "internal adam", pattern: /\badam\s*(i{1,3}|[12])\b/i },
  { name: "teez", pattern: /\bteez\b/i },
  { name: "sluber", pattern: /\bsluber\b/i },
  { name: "garsfontein", pattern: /garsfontein/i },
  { name: "sa badger", pattern: /sa badger/i },
  { name: "wagering", pattern: /\bwagering\b/i },
  { name: "gambling", pattern: /\bgambling\b/i },
  { name: "betting", pattern: /\bbetting\b/i },
  { name: "jackpot", pattern: /\bjackpot\b/i },
  { name: "cash out", pattern: /cash out/i },
  { name: "win money", pattern: /win money/i },
  { name: "payouts", pattern: /\bpayouts?\b/i },
  { name: "old stat projects", pattern: /50\+\s*projects/i },
  { name: "old stat industries", pattern: /12\+\s*industries/i },
  { name: "old stat uptime", pattern: /99%\s*uptime/i },
  { name: "old stat years", pattern: /8\+\s*years/i },
  { name: "old headline", pattern: /revenue-generating platforms/i },
  { name: "old global claim", pattern: /customers globally/i },
  { name: "empty certifications heading", pattern: /certifications\s*&\s*technical standards/i },
  { name: "account number", pattern: /account number/i },
  { name: "branch code", pattern: /branch code/i },
  { name: "iban", pattern: /\bIBAN\b/ },
  { name: "password", pattern: /\bpasswords?\b/i },
  { name: "access code", pattern: /access code/i },
];

export function findProblems(text) {
  return rules.filter((rule) => rule.pattern.test(text)).map((rule) => rule.name);
}

function walk(dir, files) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const info = statSync(path);
    if (info.isDirectory()) {
      if (entry === "node_modules" || entry === ".next") continue;
      walk(path, files);
      continue;
    }
    if (!textExtensions.has(extname(path))) continue;
    files.push(path);
  }
}

const sampleBad =
  "AI TEEZ gambling placeholder: true status: \"sold\" We can send a quote from the catalogue without digging through paper lists.";
const sampleClean =
  "55 systems sold in our first year! Smart automation. Applications opening soon. info@honeybadgertech.com";

const badHits = findProblems(sampleBad);
const cleanHits = findProblems(sampleClean);
if (badHits.length < 5 || cleanHits.length > 0) {
  console.error("Public-copy guard self-test failed.");
  console.error("bad:", badHits.join(", ") || "(none)");
  console.error("clean:", cleanHits.join(", ") || "(none)");
  process.exit(1);
}

const files = [];
for (const root of roots) {
  walk(root, files);
}

const failures = [];
for (const file of files) {
  if (file.endsWith("scripts/guard-public-copy.mjs")) continue;
  const text = readFileSync(file, "utf8");
  const hits = findProblems(text);
  if (hits.length > 0) {
    failures.push(`${file}: ${hits.join(", ")}`);
  }
}

if (failures.length > 0) {
  console.error("Public copy guard failed. These files must not ship:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Public copy guard passed (${files.length} files).`);
