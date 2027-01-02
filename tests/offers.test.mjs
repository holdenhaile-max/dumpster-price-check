import assert from "node:assert/strict";
import test from "node:test";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { selectOffers } from "../src/lib/filters.mjs";
import { statusLabel } from "../src/lib/format.mjs";
import {
  daysText,
  deliveryText,
  extraDayText,
  extraFeesText,
  allowedText,
  bannedText,
  materialSources,
  publishedItemFees,
  overagePriceText,
  overageTotal,
  perTonText,
  priceText,
  sizeText,
  tonsText,
} from "../src/lib/present.mjs";
import { numberSort, sortRows, textSortValue } from "../src/lib/sort-keys.mjs";

const dir = path.resolve("src/data/companies");
const files = (await readdir(dir)).filter((name) => name.endsWith(".json"));
const companies = await Promise.all(
  files.map(async (name) => ({
    id: name.replace(/\.json$/, ""),
    data: JSON.parse(await readFile(path.join(dir, name), "utf8")),
  })),
);

const priced = new Set([295, 300, 350, 365, 380, 395, 400, 420, 425, 450, 475, 495, 595]);
const perTon = new Set([50, 60, 42]);
const recheckedOnNov26 = new Set();
const recheckedOnNov30 = new Set();
const recheckedOnDec4 = new Set();
const recheckedOnNov24 = new Set();
const recheckedOnDec1 = new Set();
const recheckedOnDec5 = new Set();
const recheckedOnDec9 = new Set();
const recheckedOnDec13 = new Set();
const recheckedOnDec17 = new Set();
const recheckedOnDec18 = new Set();
const recheckedOnDec8 = new Set();
const recheckedOnDec12 = new Set();
const recheckedOnDec16 = new Set();
const recheckedOnNov25 = new Set();
const recheckedOnNov28 = new Set();
const recheckedOnDec2 = new Set();
const recheckedOnNov29 = new Set();
const recheckedOnDec3 = new Set();
const recheckedOnDec6 = new Set();
const recheckedOnDec7 = new Set();
const recheckedOnDec14 = new Set();
const recheckedOnDec11 = new Set();
const recheckedOnDec15 = new Set();
const recheckedOnDec10 = new Set();
const recheckedOnDec19 = new Set([
  "rocking-h-dumpsters",
  "bin-there-dump-that-aggieland",
]);
const recheckedOnDec20 = new Set([
  "waste-falcon",
  "texas-disposal-systems",
  "bvr-waste-and-recycling",
]);
const recheckedOnDec21 = new Set([
  "cti-response",
  "pronto-services",
  "aggieland-dumpster-rentals",
]);
const recheckedOnDec22 = new Set([
  "only-1-rentals",
  "texas-commercial-waste",
  "bcs-junk-removal",
]);
const recheckedOnDec23 = new Set([
  "rocking-h-dumpsters",
  "bin-there-dump-that-aggieland",
  "bvr-waste-and-recycling",
]);
const recheckedOnDec24 = new Set([
  "texas-disposal-systems",
  "waste-falcon",
  "aggieland-dumpster-rentals",
]);
const recheckedOnDec25 = new Set([
  "cti-response",
  "pronto-services",
  "bcs-junk-removal",
]);
const recheckedOnDec26 = new Set([
  "only-1-rentals",
  "texas-commercial-waste",
  "rocking-h-dumpsters",
]);
const recheckedOnDec27 = new Set([
  "aggieland-dumpster-rentals",
  "bin-there-dump-that-aggieland",
  "bvr-waste-and-recycling",
]);
const recheckedOnDec28 = new Set([
  "texas-disposal-systems",
  "waste-falcon",
  "bcs-junk-removal",
]);
const recheckedOnDec29 = new Set([
  "cti-response",
  "pronto-services",
  "only-1-rentals",
]);
const recheckedOnDec30 = new Set([
  "rocking-h-dumpsters",
  "texas-commercial-waste",
  "aggieland-dumpster-rentals",
]);
const recheckedOnDec31 = new Set([
  "bin-there-dump-that-aggieland",
  "bvr-waste-and-recycling",
  "bcs-junk-removal",
]);
const recheckedOnJan1 = new Set([
  "texas-disposal-systems",
  "waste-falcon",
  "cti-response",
]);
const recheckedOnJan2 = new Set([
  "only-1-rentals",
  "pronto-services",
  "aggieland-dumpster-rentals",
]);

test("excluded companies are not in the price files", () => {
  const blob = JSON.stringify(companies);
  assert.equal(blob.includes("5stardumps"), false);
  assert.equal(blob.includes("Aggregate Underground"), false);
  assert.equal(blob.includes("aggregateuat"), false);
});

test("every published dollar amount is one of the checked prices", () => {
  const offers = companies.flatMap((company) => company.data.offers);
  assert.equal(offers.length, 39);
  for (const company of companies) {
    let expectedChecked = "2026-11-19";
    if (recheckedOnNov24.has(company.id)) expectedChecked = "2026-11-24";
    if (recheckedOnNov25.has(company.id)) expectedChecked = "2026-11-25";
    if (recheckedOnNov26.has(company.id)) expectedChecked = "2026-11-26";
    if (recheckedOnDec1.has(company.id)) expectedChecked = "2026-12-01";
    if (recheckedOnNov28.has(company.id)) expectedChecked = "2026-11-28";
    if (recheckedOnDec2.has(company.id)) expectedChecked = "2026-12-02";
    if (recheckedOnNov29.has(company.id)) expectedChecked = "2026-11-29";
    if (recheckedOnNov30.has(company.id)) expectedChecked = "2026-11-30";
    if (recheckedOnDec3.has(company.id)) expectedChecked = "2026-12-03";
    if (recheckedOnDec4.has(company.id)) expectedChecked = "2026-12-04";
    if (recheckedOnDec5.has(company.id)) expectedChecked = "2026-12-05";
    if (recheckedOnDec6.has(company.id)) expectedChecked = "2026-12-06";
    if (recheckedOnDec7.has(company.id)) expectedChecked = "2026-12-07";
    if (recheckedOnDec8.has(company.id)) expectedChecked = "2026-12-08";
    if (recheckedOnDec9.has(company.id)) expectedChecked = "2026-12-09";
    if (recheckedOnDec10.has(company.id)) expectedChecked = "2026-12-10";
    if (recheckedOnDec11.has(company.id)) expectedChecked = "2026-12-11";
    if (recheckedOnDec12.has(company.id)) expectedChecked = "2026-12-12";
    if (recheckedOnDec13.has(company.id)) expectedChecked = "2026-12-13";
    if (recheckedOnDec14.has(company.id)) expectedChecked = "2026-12-14";
    if (recheckedOnDec15.has(company.id)) expectedChecked = "2026-12-15";
    if (recheckedOnDec16.has(company.id)) expectedChecked = "2026-12-16";
    if (recheckedOnDec17.has(company.id)) expectedChecked = "2026-12-17";
    if (recheckedOnDec18.has(company.id)) expectedChecked = "2026-12-18";
    if (recheckedOnDec19.has(company.id)) expectedChecked = "2026-12-19";
    if (recheckedOnDec20.has(company.id)) expectedChecked = "2026-12-20";
    if (recheckedOnDec21.has(company.id)) expectedChecked = "2026-12-21";
    if (recheckedOnDec22.has(company.id)) expectedChecked = "2026-12-22";
    if (recheckedOnDec23.has(company.id)) expectedChecked = "2026-12-23";
    if (recheckedOnDec24.has(company.id)) expectedChecked = "2026-12-24";
    if (recheckedOnDec25.has(company.id)) expectedChecked = "2026-12-25";
    if (recheckedOnDec26.has(company.id)) expectedChecked = "2026-12-26";
    if (recheckedOnDec27.has(company.id)) expectedChecked = "2026-12-27";
    if (recheckedOnDec28.has(company.id)) expectedChecked = "2026-12-28";
    if (recheckedOnDec29.has(company.id)) expectedChecked = "2026-12-29";
    if (recheckedOnDec30.has(company.id)) expectedChecked = "2026-12-30";
    if (recheckedOnDec31.has(company.id)) expectedChecked = "2026-12-31";
    if (recheckedOnJan1.has(company.id)) expectedChecked = "2027-01-01";
    if (recheckedOnJan2.has(company.id)) expectedChecked = "2027-01-02";
    assert.equal(company.data.checked, expectedChecked);
    for (const offer of company.data.offers) {
      assert.equal(offer.checked, expectedChecked);
      if (offer.price == null) {
        assert.equal(offer.status, "quote");
      } else {
        assert.equal(priced.has(offer.price), true);
        assert.notEqual(offer.status, "quote");
      }
      if (offer.perTon != null) assert.equal(perTon.has(offer.perTon), true);
      assert.notEqual(offer.perTon, 45);
    }
  }
});

test("the 7-day ranking uses only rentals whose page states 7 days and a price", () => {
  const rows = selectOffers(companies, {
    days: 7,
    pricedOnly: true,
    exactDays: true,
    product: "rental",
  });
  assert.deepEqual(
    rows
      .map((row) => [row.company.name, row.offer.price])
      .sort((a, b) => a[1] - b[1]),
    [
      ["BCS Junk Removal", 420],
      ["Waste Falcon", 425],
      ["Aggieland Dumpster Rentals", 450],
    ],
  );
});

test("Aggieland has no exact yard size, and BCS tons stay unpublished", () => {
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  for (const offer of aggieland.data.offers) {
    assert.equal(offer.sizeYards, null);
    assert.equal(sizeText(offer), "Not listed");
    assert.equal(offer.includedTons, 2);
  }
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  for (const offer of bcs.data.offers) {
    assert.equal(offer.includedTons, null);
    assert.equal(tonsText(offer), "Not listed");
    assert.equal(offer.perTon, 60);
  }
});

test("Waste Falcon booking figures are stored, and the marketing rate is not", () => {
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const twenty = falcon.data.offers.find((offer) => offer.id === "20-yard");
  const thirty = falcon.data.offers.find((offer) => offer.id === "30-yard");
  assert.equal(twenty.perTon, 42);
  assert.equal(twenty.extraDay, 8);
  assert.equal(twenty.status, "conflict");
  assert.match(twenty.shortNote, /\$42 per ton/);
  assert.match(twenty.shortNote, /\$45 per ton/);
  assert.match(twenty.shortNote, /after day 10/);
  assert.match(twenty.shortNote, /after day 7/);
  assert.equal(thirty.daysIncluded, 10);
  assert.equal(thirty.price, 475);
  const ten = falcon.data.offers.find((offer) => offer.id === "10-yard");
  assert.equal(ten.daysIncluded, null);
  assert.equal(daysText(ten), "Not listed");
  assert.equal(ten.perTon, null);
});

test("1-3 day rentals are the priced rows that state 3 days or less", () => {
  const rows = selectOffers(companies, {
    maxDays: 3,
    pricedOnly: true,
    exactDays: true,
    product: "rental",
  });
  assert.deepEqual(
    rows
      .map((row) => [row.company.name, row.offer.daysIncluded, row.offer.price])
      .sort((a, b) => a[2] - b[2] || a[1] - b[1]),
    [
      ["Aggieland Dumpster Rentals", 1, 300],
      ["Aggieland Dumpster Rentals", 2, 350],
      ["BCS Junk Removal", 3, 380],
      ["Aggieland Dumpster Rentals", 3, 400],
    ],
  );
});

test("the 1-3 day guide is linked and uses only those published short prices", async () => {
  const guide = await readFile(
    path.resolve("src/content/guides/1-3-day-weekend-dumpster-prices.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(guide, /title: 1-3 day weekend dumpster prices/);
  assert.match(guide, /maxDays: 3/);
  assert.match(guide, /pricedOnly: true/);
  assert.match(guide, /exactDays: true/);
  assert.match(guide, /updated: "2026-12-04"/);
  assert.match(guide, /Dec 6, 2026/);
  assert.match(guide, /Dec 7, 2026/);
  assert.match(guide, /Dec 8, 2026/);
  assert.match(guide, /\/guides\/dump-trailer-vs-roll-off-dumpster/);
  assert.match(guide, /\$300 plus tax/);
  assert.match(guide, /\$350 plus tax/);
  assert.match(guide, /\$400 plus tax/);
  assert.match(guide, /\$380/);
  assert.match(guide, /\$60 per ton/);
  assert.match(guide, /does not list the days/);
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/1-3-day-weekend-dumpster-prices/);
  assert.match(footer, /\/guides\/1-3-day-weekend-dumpster-prices/);
});

test("the Dec 2 recheck kept call-for-quote prices and moved the date", () => {
  for (const id of recheckedOnDec2) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2026-12-02");
    for (const offer of company.data.offers) {
      assert.equal(offer.price, null);
      assert.equal(offer.status, "quote");
      assert.equal(offer.checked, "2026-12-02");
      assert.equal(offer.perTon, null);
      assert.equal(offer.extraDay, null);
    }
  }
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  assert.deepEqual(
    tcw.data.offers.map((offer) => [offer.id, offer.sizeYards, offer.price, offer.status]),
    [
      ["20-yard", 20, null, "quote"],
      ["30-yard", 30, null, "quote"],
      ["40-yard", 40, null, "quote"],
    ],
  );
  for (const id of recheckedOnDec5) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2026-12-05");
    for (const offer of company.data.offers) {
      assert.equal(offer.price, null);
      assert.equal(offer.status, "quote");
      assert.equal(offer.checked, "2026-12-05");
      assert.equal(offer.perTon, null);
      assert.equal(offer.extraDay, null);
    }
  }
  const pronto = companies.find((company) => company.id === "pronto-services");
  assert.deepEqual(
    pronto.data.offers.map((offer) => [offer.id, offer.weightLimitTons, tonsText(offer)]),
    [
      ["20-yard", 4, "4 tons limit"],
      ["30-yard", 5, "5 tons limit"],
      ["40-yard", 6, "6 tons limit"],
    ],
  );
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  assert.equal(daysText(bin.data.offers[0]), "7 days, typical");
  assert.equal(bin.data.phone, "346-742-1020");
  assert.equal(bin.data.address, "41900 N. MIll Drive, Magnolia, Texas 77354");
  assert.equal(JSON.stringify(bin.data).includes("979-205-7587"), false);
  assert.equal(JSON.stringify(bin.data).includes("3608 E. 29th"), false);
  assert.deepEqual(
    bin.data.offers.map((offer) => [offer.id, offer.dimensions, offer.price]),
    [
      ["4-yard", "10 ft long, 5.5 ft wide, 2 ft high", null],
      ["6-yard", "10 ft long, 5.5 ft wide, 3 ft high", null],
      ["10-yard", "10 ft long, 7 ft wide, 4 ft high", null],
      ["15-yard", "11 ft long, 8 ft wide, 4.5 ft high", null],
      ["20-yard", "11 ft long, 8 ft wide, 6 ft high", null],
    ],
  );
  assert.equal(statusLabel("unverified"), "Unverified");
});

test("ton totals use the published allowance and do not treat a blank allowance as zero", () => {
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const oneDay = aggieland.data.offers[0];
  assert.equal(overagePriceText(oneDay, 1, "stated"), "$300 plus tax");
  assert.equal(overagePriceText(oneDay, 2, "stated"), "$300 plus tax");
  assert.equal(overagePriceText(oneDay, 3, "stated"), "$350 plus tax");
  assert.equal(overagePriceText(oneDay, 4, "stated"), "$400 plus tax");
  assert.equal(overageTotal(oneDay, 2, "every-ton"), null);
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const twenty = falcon.data.offers.find((offer) => offer.id === "20-yard");
  const thirty = falcon.data.offers.find((offer) => offer.id === "30-yard");
  const ten = falcon.data.offers.find((offer) => offer.id === "10-yard");
  assert.deepEqual(
    [1, 2, 3, 4].map((tons) => overageTotal(twenty, tons, "stated").total),
    [467, 509, 551, 593],
  );
  assert.equal(overageTotal(thirty, 2, "stated").total, 559);
  assert.equal(overageTotal(thirty, 4, "stated").total, 643);
  assert.equal(overageTotal(ten, 2, "stated"), null);
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  const threeDay = bcs.data.offers[0];
  const sevenDay = bcs.data.offers[1];
  assert.equal(overageTotal(threeDay, 2, "stated"), null);
  assert.equal(overageTotal(threeDay, 2, "every-ton").total, 500);
  assert.equal(overageTotal(sevenDay, 1, "every-ton").total, 480);
  assert.equal(overageTotal(sevenDay, 2, "every-ton").total, 540);
  assert.equal(overageTotal(sevenDay, 4, "every-ton").total, 660);
});

test("the ton fee guide is linked and uses published rates only", async () => {
  const guide = await readFile(path.resolve("src/content/guides/what-extra-tons-cost.mdx"), "utf8");
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  assert.match(guide, /title: What 1, 2, 3, and 4 tons add to the price/);
  assert.match(guide, /OverageTable mode="stated"/);
  assert.match(guide, /OverageTable mode="every-ton"/);
  assert.match(guide, /\$509/);
  assert.match(guide, /\$540/);
  assert.match(guide, /\$45 per ton/);
  assert.match(guide, /does not guess/);
  assert.match(guide, /updated: "2026-11-26"/);
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/what-extra-tons-cost/);
  assert.match(footer, /\/guides\/what-extra-tons-cost/);
  assert.match(cities, /\/guides\/what-extra-tons-cost/);
});

test("inclusion cells use the published fee and say Not listed when the page does not", () => {
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const trailer = aggieland.data.offers[0];
  assert.equal(perTonText(trailer), "$50 per ton");
  assert.equal(deliveryText(trailer), "Included within 20 miles of 77845. $50 if farther.");
  assert.equal(extraDayText(trailer), "Not listed");
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.equal(perTonText(bcs.data.offers[0]), "$60 per ton");
  assert.equal(deliveryText(bcs.data.offers[0]), "Not listed");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const twenty = falcon.data.offers.find((offer) => offer.id === "20-yard");
  assert.equal(tonsText(twenty), "0 included");
  assert.equal(perTonText(twenty), "$42 per ton");
  assert.equal(extraDayText(twenty), "$8 a day after day 10");
  assert.equal(deliveryText(twenty), "Not listed");
  const ten = falcon.data.offers.find((offer) => offer.id === "10-yard");
  assert.equal(perTonText(ten), "Not listed");
  assert.equal(extraDayText(ten), "Not listed");
});

test("the what's included guide is linked and uses published inclusion facts", async () => {
  const guide = await readFile(
    path.resolve("src/content/guides/whats-included-dumpster-rental.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  assert.match(guide, /title: "What's included: tons, delivery, overage, extra days"/);
  assert.match(guide, /IncludedTable/);
  assert.match(guide, /\$50 per ton/);
  assert.match(guide, /\$60 per ton/);
  assert.match(guide, /\$42 per ton/);
  assert.match(guide, /\$8 a day after day 10/);
  assert.match(guide, /Not listed/);
  assert.match(guide, /8,000 lbs/);
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/whats-included-dumpster-rental/);
  assert.match(footer, /\/guides\/whats-included-dumpster-rental/);
  assert.match(cities, /\/guides\/whats-included-dumpster-rental/);
});

test("the Nov 25 recheck kept call-for-quote prices and moved only the date", () => {
  for (const id of recheckedOnNov25) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2026-11-25");
    for (const offer of company.data.offers) {
      assert.equal(offer.price, null);
      assert.equal(offer.status, "quote");
      assert.equal(offer.checked, "2026-11-25");
      assert.equal(offer.perTon, null);
      assert.equal(offer.extraDay, null);
    }
  }
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  assert.deepEqual(
    bvr.data.offers.map((offer) => [offer.id, offer.sizeYards, offer.price]),
    [
      ["14-yard", 14, null],
      ["20-yard", 20, null],
      ["30-yard", 30, null],
      ["40-yard", 40, null],
    ],
  );
  assert.match(bvr.data.offers[0].shortNote, /6 pickup loads/);
  assert.match(bvr.data.offers[1].shortNote, /8 pickup loads/);
  assert.match(bvr.data.offers[2].shortNote, /14 pickup loads/);
  assert.match(bvr.data.offers[3].shortNote, /16 pickup loads/);
  assert.match(bvr.data.prohibited, /asbestos, batteries, and flammable liquids/);
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  assert.deepEqual(
    tds.data.offers.map((offer) => [offer.id, offer.dimensions, offer.price]),
    [
      ["20-yard", "22L x 8W x 3.5H. Unit not stated.", null],
      ["30-yard", "22L x 8W x 6H. Unit not stated.", null],
      ["40-yard", "22L x 8W x 8H. Unit not stated.", null],
    ],
  );
  for (const offer of tds.data.offers) {
    assert.equal(/ft|feet|foot/i.test(offer.dimensions), false);
    assert.equal(offer.weightLimitTons, null);
    assert.equal(offer.includedTons, null);
  }
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.equal(bcs.data.checked, "2026-12-31");
  assert.equal(bcs.data.junkRemoval.checked, "2026-12-31");
  assert.deepEqual(
    bcs.data.junkRemoval.items.map((item) => item.amount),
    [125, null, 10, 650, 325, 385, null],
  );
});

test("the dumpster vs junk removal guide uses published prices and is linked", async () => {
  const guide = await readFile(
    path.resolve("src/content/guides/dumpster-vs-junk-removal.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  const companyPage = await readFile(path.resolve("src/pages/companies/[slug].astro"), "utf8");
  const haulers = JSON.parse(
    await readFile(path.resolve("src/data/junk-haulers.json"), "utf8"),
  );
  assert.match(guide, /title: Dumpster vs junk removal/);
  assert.match(guide, /ServiceCompareTable/);
  assert.match(guide, /\$380/);
  assert.match(guide, /\$650/);
  assert.match(guide, /\$325/);
  assert.match(guide, /\$385/);
  assert.match(guide, /\$20 to \$30/);
  assert.match(guide, /About \$900|about \$900/);
  assert.match(guide, /\$40 to \$60/);
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/dumpster-vs-junk-removal/);
  assert.match(footer, /\/guides\/dumpster-vs-junk-removal/);
  assert.match(cities, /\/guides\/dumpster-vs-junk-removal/);
  assert.match(companyPage, /\/guides\/dumpster-vs-junk-removal/);
  const names = haulers.map((hauler) => hauler.name).sort();
  assert.deepEqual(names, ["979 Junk Removal", "ME3 Junk Solutions"]);
  for (const hauler of haulers) {
    const expectedChecked = hauler.name === "ME3 Junk Solutions" ? "2026-11-30" : "2026-12-01";
    assert.equal(hauler.checked, expectedChecked);
    for (const item of hauler.items) {
      assert.match(item.sourceUrl, /^https:\/\//);
      assert.equal(item.amount == null, false);
      if (item.priceText) assert.match(item.priceText, /\$/);
    }
  }
  const target = haulers
    .find((hauler) => hauler.name === "ME3 Junk Solutions")
    .items.find((item) => item.amount === 900);
  assert.equal(target.priceText, "About $900");
  const junk = haulers.find((hauler) => hauler.name === "979 Junk Removal");
  const byLabel = Object.fromEntries(junk.items.map((item) => [item.label, item]));
  assert.equal(byLabel["Small chair"].priceText, "$20 to $30");
  assert.equal(byLabel["Small chair"].sourceUrl, "https://www.979junkremoval.com/");
  assert.equal(byLabel["Minimum charge"].amount, 50);
  assert.equal(byLabel["Minimum charge"].priceText, null);
  assert.equal(byLabel["Minimum charge"].sourceUrl, "https://www.979junkremoval.com/pricing");
  assert.equal(byLabel["TV"].priceText, "$25 to $50");
  assert.equal(byLabel["Small table"].priceText, "$30 to $50");
  assert.equal(byLabel["Dining table"].priceText, "$50 to $75");
  assert.equal(byLabel["Desk"].priceText, "$40 to $60");
  assert.equal(byLabel["Bookshelf"].priceText, "$25 to $45");
  assert.equal(byLabel["Dishwasher"].priceText, "$40 to $60");
  assert.equal(byLabel["Grill"].priceText, "$40 to $60");
  assert.equal(byLabel["Lawn mower"].priceText, "$40 to $60");
  assert.equal(byLabel["Exercise equipment"].priceText, "$40 to $100");
  assert.equal(byLabel["Large pile of branches"].priceText, "$50 to $150");
  assert.match(guide, /\$50 minimum charge/);
  assert.match(guide, /https:\/\/www\.979junkremoval\.com\/pricing/);
});

test("missing prices sort last and call for quote does not look like a dollar amount", () => {
  const rows = [
    { name: "quote", price: numberSort(null), label: priceText({ price: null, status: "quote", taxIncluded: null }) },
    { name: "low", price: numberSort(300), label: priceText({ price: 300, status: "verified", taxIncluded: false }) },
    { name: "high", price: numberSort(475), label: priceText({ price: 475, status: "conflict", taxIncluded: null }) },
  ];
  assert.deepEqual(
    sortRows(rows, "price", "asc").map((row) => row.name),
    ["low", "high", "quote"],
  );
  assert.equal(rows[0].label, "Call for quote");
  assert.equal(rows[1].label, "$300 plus tax");
  assert.equal(textSortValue("Not listed").missing, true);
  assert.equal(textSortValue("Not published").missing, true);
  assert.match(extraFeesText({ perTon: null, extraDay: null, extraDayLabel: null, deliveryLabel: null }), /Not listed/);
});

test("the Dec 4 recheck kept the same dollar amounts", () => {
  const falconDate = companies.find((item) => item.id === "waste-falcon");
  assert.equal(falconDate.data.checked, "2027-01-01");
  for (const offer of falconDate.data.offers) assert.equal(offer.checked, "2027-01-01");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => offer.price),
    [300, 350, 400, 450],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.deepEqual(
    bcs.data.offers.map((offer) => [offer.price, offer.perTon]),
    [
      [380, 60],
      [420, 60],
    ],
  );
  assert.deepEqual(
    bcs.data.junkRemoval.items.map((item) => item.amount),
    [125, null, 10, 650, 325, 385, null],
  );
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const twenty = falcon.data.offers.find((offer) => offer.id === "20-yard");
  const thirty = falcon.data.offers.find((offer) => offer.id === "30-yard");
  assert.equal(twenty.status, "conflict");
  assert.equal(twenty.price, 425);
  assert.equal(twenty.perTon, 42);
  assert.equal(thirty.status, "conflict");
  assert.equal(thirty.price, 475);
  assert.equal(thirty.perTon, 42);
});

test("item rules use the company file and say Not published when a page is silent", () => {
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  assert.match(allowedText(bvr.data), /concrete, asphalt, wood, and scrap metal/);
  assert.match(bannedText(bvr.data), /asbestos, batteries, and flammable liquids/);
  assert.equal(publishedItemFees(bvr.data), "Not published");
  const cti = companies.find((company) => company.id === "cti-response");
  assert.equal(allowedText(cti.data), "Not published");
  assert.match(bannedText(cti.data), /Hazardous materials/);
  assert.equal(publishedItemFees(cti.data), "Not published");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.match(publishedItemFees(aggieland.data), /tires, Freon units, or chemicals/);
  assert.match(publishedItemFees(aggieland.data), /not published/i);
  assert.equal(materialSources(aggieland.id, aggieland.data)[0].url, "https://aggielanddumpsters.com/faqs/");
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.match(publishedItemFees(bcs.data), /\$10 each/);
  assert.match(materialSources(bcs.id, bcs.data)[0].url, /terms-conditions/);
  const falcon = companies.find((company) => company.id === "waste-falcon");
  assert.match(publishedItemFees(falcon.data), /\$10 each/);
  assert.match(publishedItemFees(falcon.data), /\$25 each/);
  assert.match(falcon.data.prohibited, /not allowed/);
  assert.equal(materialSources(falcon.id, falcon.data).length, 2);
  for (const company of companies) {
    for (const source of materialSources(company.id, company.data)) {
      assert.match(source.url, /^https:\/\//);
      assert.equal(source.label.length > 0, true);
    }
  }
});

test("the what can go in guide is linked and does not invent a price", async () => {
  const guide = await readFile(
    path.resolve("src/content/guides/what-can-you-put-in-a-dumpster.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  const companyPage = await readFile(path.resolve("src/pages/companies/[slug].astro"), "utf8");
  assert.match(guide, /title: What you can and can't put in a dumpster/);
  assert.match(guide, /AllowedItemsTable/);
  assert.match(guide, /Not published/);
  assert.match(guide, /That is general guidance/);
  assert.match(guide, /\$10 each/);
  assert.match(guide, /\$25 each/);
  assert.match(guide, /updated: "2026-11-26"/);
  assert.match(guide, /asbestos, batteries, and flammable liquids/);
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/what-can-you-put-in-a-dumpster/);
  assert.match(footer, /\/guides\/what-can-you-put-in-a-dumpster/);
  assert.match(cities, /\/guides\/what-can-you-put-in-a-dumpster/);
  assert.match(companyPage, /\/guides\/what-can-you-put-in-a-dumpster/);
});

test("the project size guide is linked and does not invent a project price", async () => {
  const guide = await readFile(
    path.resolve("src/content/guides/what-size-dumpster-for-a-roof-remodel-or-cleanout.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  assert.match(guide, /title: What size dumpster for a roof, a remodel, or a cleanout/);
  assert.match(guide, /product: rental/);
  assert.match(guide, /6 pickup loads/);
  assert.match(guide, /14 pickup loads/);
  assert.match(guide, /roof tear-offs/);
  assert.match(guide, /\$380/);
  assert.match(guide, /\$425/);
  assert.match(guide, /\$42 per ton/);
  assert.match(guide, /does not guess/);
  assert.match(guide, /updated: "2026-12-04"/);
  assert.match(guide, /20, 30, and 40 cubic yard/);
  const allowed = new Set([8, 42, 45, 60, 295, 300, 350, 365, 380, 395, 400, 420, 425, 450, 475, 495, 595]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/what-size-dumpster-for-a-roof-remodel-or-cleanout/);
  assert.match(footer, /\/guides\/what-size-dumpster-for-a-roof-remodel-or-cleanout/);
  assert.match(cities, /\/guides\/what-size-dumpster-for-a-roof-remodel-or-cleanout/);
});

test("Rocking H prices come from its item pages and do not pick a landfill rate", () => {
  const company = companies.find((item) => item.id === "rocking-h-dumpsters");
  assert.equal(company.data.name, "Rocking H Dumpsters");
  assert.equal(company.data.phone, "979-398-2755");
  assert.deepEqual(company.data.cities, ["college-station", "bryan", "iola", "hearne", "madisonville", "franklin", "calvert", "bremond", "kurten", "centerville", "bedias", "buffalo", "normangee", "wheelock", "wixon-valley", "jewett", "north-zulch", "marquez", "leona"]);
  assert.equal(company.data.checked, "2026-12-30");
  assert.equal(company.data.address, "12098 FM 1940, Franklin, TX 77856");
  assert.deepEqual(
    company.data.offers.map((offer) => [
      offer.id,
      offer.sizeYards,
      offer.price,
      offer.daysIncluded,
      offer.sourceUrl,
    ]),
    [
      ["10-yard", 10, 295, 10, "https://www.rockinghdumpsters.com/items/10_yard_dumpster_(10_day)/"],
      ["20-yard", 20, 395, 10, "https://www.rockinghdumpsters.com/items/20_yard_dumpster_(10_day)/"],
      ["30-yard", 30, 495, 10, "https://www.rockinghdumpsters.com/items/30_yard_dumpster_(10_day)/"],
      ["40-yard", 40, 595, 10, "https://www.rockinghdumpsters.com/items/40_yard_dumpster/"],
    ],
  );
  for (const offer of company.data.offers) {
    assert.equal(offer.status, "verified");
    assert.equal(offer.includedTons, null);
    assert.equal(offer.perTon, null);
    assert.equal(offer.extraDay, 5);
    assert.equal(offer.taxIncluded, null);
    assert.equal(tonsText(offer), "Not listed");
    assert.equal(perTonText(offer), "Not listed");
    assert.equal(extraDayText(offer), "$5 per day to extend rental");
    assert.match(deliveryText(offer), /Fuel surcharge/);
    assert.equal(overageTotal(offer, 2, "every-ton"), null);
    assert.equal(overageTotal(offer, 2, "stated"), null);
    assert.match(offer.shortNote, /\$32 or \$73 per ton/);
  }
  assert.match(publishedItemFees(company.data), /\$10 to \$25 each/);
  assert.match(publishedItemFees(company.data), /\$20 each/);
  const week = selectOffers(companies, {
    days: 7,
    pricedOnly: true,
    exactDays: true,
    product: "rental",
  });
  assert.equal(
    week.some((row) => row.companyId === "rocking-h-dumpsters"),
    false,
  );
});

test("the placement guide cites city pages and does not invent a permit price", async () => {
  const guide = await readFile(
    path.resolve("src/content/guides/where-to-put-a-dumpster-college-station-bryan.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  const companyPage = await readFile(path.resolve("src/pages/companies/[slug].astro"), "utf8");
  assert.match(guide, /title: Where to put a dumpster in College Station and Bryan/);
  assert.match(guide, /pricedOnly: true/);
  assert.match(guide, /\$100/);
  assert.match(guide, /not on private property/);
  assert.match(guide, /Section 26-10/);
  assert.match(guide, /Section 2-117/);
  assert.match(guide, /does not print those dollar amounts/);
  assert.match(guide, /no checked rental price/);
  assert.match(guide, /updated: "2026-11-27"/);
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/where-to-put-a-dumpster-college-station-bryan/);
  assert.match(footer, /\/guides\/where-to-put-a-dumpster-college-station-bryan/);
  assert.match(cities, /\/guides\/where-to-put-a-dumpster-college-station-bryan/);
  assert.match(companyPage, /\/guides\/where-to-put-a-dumpster-college-station-bryan/);
});

test("Iola lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/iola.json"), "utf8"));
  assert.equal(city.name, "Iola");
  assert.equal(city.order, 3);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /Dec 23, 2026/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "bcs-junk-removal",
    "rocking-h-dumpsters",
    "bvr-waste-and-recycling",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("iola");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "iola", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort(),
    [
      ["bcs-junk-removal", 380],
      ["bcs-junk-removal", 420],
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ].sort(),
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/iola/);
  assert.match(footer, /\/cities\/iola/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 4 recheck kept Texas Disposal Systems on the same quote rows", () => {
  const tdsOnly = companies.find((item) => item.id === "texas-disposal-systems");
  assert.equal(tdsOnly.data.checked, "2027-01-01");
  for (const offer of tdsOnly.data.offers) assert.equal(offer.checked, "2027-01-01");
});

test("the Dec 3 recheck kept the same prices and moved only the date", () => {
  for (const id of recheckedOnDec3) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2026-12-03");
    for (const offer of company.data.offers) assert.equal(offer.checked, "2026-12-03");
  }
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => [offer.price, offer.perTon, offer.includedTons]),
    [
      [300, 50, 2],
      [350, 50, 2],
      [400, 50, 2],
      [450, 50, 2],
    ],
  );
  assert.equal(aggieland.data.cities.includes("navasota"), false);
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.deepEqual(
    bcs.data.offers.map((offer) => [offer.price, offer.perTon, offer.status]),
    [
      [380, 60, "verified"],
      [420, 60, "verified"],
    ],
  );
  assert.equal(bcs.data.junkRemoval.checked, "2026-12-31");
  assert.equal(bcs.data.checked, "2026-12-31");
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  for (const offer of tds.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
});

test("Navasota lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/navasota.json"), "utf8"));
  assert.equal(city.name, "Navasota");
  assert.equal(city.order, 4);
  assert.match(city.summary, /\$380/);
  assert.match(city.summary, /\$420/);
  assert.match(city.summary, /Dec 31, 2026/);
  assert.match(city.summary, /Jan 1, 2027/);
  assert.match(city.summary, /Jan 2, 2027/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "bcs-junk-removal",
    "texas-disposal-systems",
    "cti-response",
    "bin-there-dump-that-aggieland",
    "bvr-waste-and-recycling",
    "texas-commercial-waste",
    "only-1-rentals",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("navasota");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "navasota", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort(),
    [
      ["bcs-junk-removal", 380],
      ["bcs-junk-removal", 420],
    ].sort(),
  );
  const only = companies.find((company) => company.id === "only-1-rentals");
  assert.equal(only.data.phone, "936-825-2444");
  assert.equal(only.data.checked, "2027-01-02");
  assert.deepEqual(only.data.cities, ["navasota"]);
  assert.deepEqual(
    only.data.offers.map((offer) => [
      offer.id,
      offer.sizeYards,
      offer.price,
      offer.daysIncluded,
      offer.includedTons,
      offer.status,
    ]),
    [
      ["30-yard", 30, null, 14, 4, "quote"],
      ["40-yard", 40, null, 14, 4, "quote"],
    ],
  );
  for (const offer of only.data.offers) {
    assert.equal(/ft|feet|foot/i.test(offer.dimensions), false);
    assert.equal(offer.perTon, null);
    assert.equal(tonsText(offer), "4 tons included");
    assert.equal(daysText(offer), "14 days");
    assert.equal(priceText(offer), "Call for quote");
  }
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/navasota/);
  assert.match(footer, /\/cities\/navasota/);
  const blob = JSON.stringify(city) + JSON.stringify(only.data);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("Caldwell lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/caldwell.json"), "utf8"));
  assert.equal(city.name, "Caldwell");
  assert.equal(city.order, 5);
  assert.match(city.summary, /\$380/);
  assert.match(city.summary, /\$420/);
  assert.match(city.summary, /Jan 1, 2027/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.match(city.summary, /Dec 31, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "bcs-junk-removal",
    "texas-disposal-systems",
    "cti-response",
    "bin-there-dump-that-aggieland",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("caldwell");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "caldwell", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort(),
    [
      ["bcs-junk-removal", 380],
      ["bcs-junk-removal", 420],
    ].sort(),
  );
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.equal(aggieland.data.cities.includes("caldwell"), false);
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/caldwell/);
  assert.match(footer, /\/cities\/caldwell/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("Brenham lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/brenham.json"), "utf8"));
  assert.equal(city.name, "Brenham");
  assert.equal(city.order, 6);
  assert.match(city.summary, /\$380/);
  assert.match(city.summary, /\$420/);
  assert.match(city.summary, /Jan 1, 2027/);
  assert.match(city.summary, /Dec 22, 2026/);
  assert.match(city.summary, /Dec 31, 2026/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "bcs-junk-removal",
    "cti-response",
    "bin-there-dump-that-aggieland",
    "bvr-waste-and-recycling",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("brenham");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "brenham", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort(),
    [
      ["bcs-junk-removal", 380],
      ["bcs-junk-removal", 420],
    ].sort(),
  );
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  const pronto = companies.find((company) => company.id === "pronto-services");
  assert.equal(aggieland.data.cities.includes("brenham"), false);
  assert.equal(falcon.data.cities.includes("brenham"), false);
  assert.equal(rocking.data.cities.includes("brenham"), false);
  assert.equal(pronto.data.cities.includes("brenham"), false);
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/brenham/);
  assert.match(footer, /\/cities\/brenham/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the 30 vs 40 guide uses only published sizes and prices", async () => {
  const guide = await readFile(
    path.resolve("src/content/guides/30-vs-40-yard-dumpsters.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  assert.match(guide, /title: 30 vs 40 yard dumpsters/);
  assert.match(guide, /sizes: "30,40"/);
  assert.match(guide, /\$475/);
  assert.match(guide, /\$495/);
  assert.match(guide, /\$595/);
  assert.match(guide, /does not list a 40-yard/);
  assert.match(guide, /Call for quote/);
  assert.match(guide, /updated: "2026-12-04"/);
  const rows = selectOffers(companies, { sizes: "30,40", product: "rental" });
  assert.equal(rows.some((row) => row.companyId === "aggieland-dumpster-rentals"), false);
  assert.equal(rows.some((row) => row.companyId === "bcs-junk-removal"), false);
  assert.equal(rows.some((row) => row.offer.sizeYards === 40 && row.offer.price === 595), true);
  assert.equal(rows.some((row) => row.companyId === "waste-falcon" && row.offer.sizeYards === 40), false);
  const allowed = new Set([5, 8, 32, 42, 45, 73, 475, 495, 595]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/30-vs-40-yard-dumpsters/);
  assert.match(footer, /\/guides\/30-vs-40-yard-dumpsters/);
  assert.match(cities, /\/guides\/30-vs-40-yard-dumpsters/);
});

test("the extra day guide adds only published daily fees", async () => {
  const guide = await readFile(
    path.resolve("src/content/guides/what-an-extra-day-costs.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  assert.match(guide, /title: What an extra day costs/);
  assert.match(guide, /rocking-h-dumpsters\/10-yard/);
  assert.match(guide, /waste-falcon\/30-yard/);
  assert.match(guide, /\$300, \$305, and \$310/);
  assert.match(guide, /\$483/);
  assert.match(guide, /does not add \$8 to \$425/);
  assert.match(guide, /updated: "2026-12-05"/);
  assert.match(guide, /Dec 8, 2026/);
  assert.match(guide, /Dec 5, 2026/);
  const rows = selectOffers(companies, {
    only: "rocking-h-dumpsters/10-yard,rocking-h-dumpsters/20-yard,rocking-h-dumpsters/30-yard,rocking-h-dumpsters/40-yard,waste-falcon/20-yard,waste-falcon/30-yard",
    product: "rental",
  });
  assert.equal(rows.length, 6);
  assert.equal(rows.every((row) => row.offer.extraDay != null), true);
  const allowed = new Set([
    5, 8, 295, 300, 305, 310, 395, 400, 405, 410, 425, 475, 483, 491, 495, 499, 500, 505, 510,
    595, 600, 605, 610,
  ]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/what-an-extra-day-costs/);
  assert.match(footer, /\/guides\/what-an-extra-day-costs/);
  assert.match(cities, /\/guides\/what-an-extra-day-costs/);
});

test("the Dec 6 recheck kept the same prices and the per-yard guide divides only published sizes", async () => {
  for (const id of recheckedOnDec6) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2026-12-06");
    for (const offer of company.data.offers) assert.equal(offer.checked, "2026-12-06");
  }
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  for (const offer of [...bvr.data.offers, ...tcw.data.offers]) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => [offer.price, offer.perTon, offer.includedTons]),
    [
      [300, 50, 2],
      [350, 50, 2],
      [400, 50, 2],
      [450, 50, 2],
    ],
  );
  assert.equal(aggieland.data.offers[0].deliveryLabel, "Included within 20 miles of 77845. $50 if farther.");
  const guide = await readFile(
    path.resolve("src/content/guides/price-per-yard-which-dumpster-size-is-the-best-deal.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  assert.match(guide, /title: "Price per yard: which dumpster size is the best deal"/);
  assert.match(guide, /rocking-h-dumpsters\/40-yard/);
  assert.match(guide, /\$14\.875 per yard/);
  assert.match(guide, /\$29\.50 per yard/);
  assert.match(guide, /\$10 per yard/);
  assert.match(guide, /one third of a cent is left over/);
  assert.match(guide, /does not divide those prices by 20/);
  assert.match(guide, /updated: "2026-12-06"/);
  assert.match(guide, /Dec 6, 2026/);
  assert.match(guide, /Dec 8, 2026/);
  const rows = selectOffers(companies, {
    only: "rocking-h-dumpsters/10-yard,rocking-h-dumpsters/20-yard,rocking-h-dumpsters/30-yard,rocking-h-dumpsters/40-yard,waste-falcon/10-yard,waste-falcon/15-yard,waste-falcon/20-yard,waste-falcon/30-yard,bcs-junk-removal/15-yard-3-day,bcs-junk-removal/15-yard-7-day",
    product: "rental",
  });
  assert.equal(rows.length, 10);
  assert.equal(rows.every((row) => row.offer.price != null && row.offer.sizeYards != null), true);
  assert.equal(rows.some((row) => row.companyId === "aggieland-dumpster-rentals"), false);
  const allowed = new Set([
    10, 14, 15, 16, 19, 21, 25, 28, 29, 32, 36, 40, 42, 45, 60, 73, 100, 295, 300, 350, 365, 380,
    395, 400, 420, 425, 450, 475, 495, 595,
  ]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/price-per-yard-which-dumpster-size-is-the-best-deal/);
  assert.match(footer, /\/guides\/price-per-yard-which-dumpster-size-is-the-best-deal/);
  assert.match(cities, /\/guides\/price-per-yard-which-dumpster-size-is-the-best-deal/);
});

test("the Dec 7 recheck kept the same prices and the trailer guide uses those rows", async () => {
  for (const id of recheckedOnDec7) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2026-12-07");
    for (const offer of company.data.offers) assert.equal(offer.checked, "2026-12-07");
  }
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.equal(bcs.data.junkRemoval.checked, "2026-12-31");
  assert.equal(bcs.data.checked, "2026-12-31");
  assert.deepEqual(
    bcs.data.offers.map((offer) => [offer.price, offer.daysIncluded, offer.perTon, offer.status]),
    [
      [380, 3, 60, "verified"],
      [420, 7, 60, "verified"],
    ],
  );
  assert.match(bcs.data.offers[0].note, /when availability permits/);
  const only = companies.find((company) => company.id === "only-1-rentals");
  for (const offer of only.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
    assert.equal(offer.includedTons, 4);
    assert.equal(offer.daysIncluded, 14);
  }
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.deepEqual(
    rocking.data.offers.map((offer) => offer.price),
    [295, 395, 495, 595],
  );
  const guide = await readFile(
    path.resolve("src/content/guides/dump-trailer-vs-roll-off-dumpster.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  assert.match(guide, /title: Dump trailer vs roll-off dumpster/);
  assert.match(guide, /aggieland-dumpster-rentals\/1-day/);
  assert.match(guide, /rocking-h-dumpsters\/40-yard/);
  assert.match(guide, /\$300 plus tax/);
  assert.match(guide, /\$450 plus tax/);
  assert.match(guide, /\$295/);
  assert.match(guide, /\$595/);
  assert.match(guide, /fits in one parking space/);
  assert.match(guide, /within 20 miles of 77845/);
  assert.match(guide, /fuel surcharge/);
  assert.match(guide, /14 days/);
  assert.match(guide, /4 tons/);
  assert.match(guide, /updated: "2026-12-07"/);
  assert.match(guide, /Dec 7, 2026/);
  assert.match(guide, /Dec 6, 2026/);
  assert.match(guide, /Dec 8, 2026/);
  const rows = selectOffers(companies, {
    only: "aggieland-dumpster-rentals/1-day,aggieland-dumpster-rentals/2-day,aggieland-dumpster-rentals/3-day,aggieland-dumpster-rentals/7-day,bcs-junk-removal/15-yard-3-day,bcs-junk-removal/15-yard-7-day,rocking-h-dumpsters/10-yard,rocking-h-dumpsters/20-yard,rocking-h-dumpsters/30-yard,rocking-h-dumpsters/40-yard,waste-falcon/10-yard,waste-falcon/15-yard,waste-falcon/20-yard,waste-falcon/30-yard",
    product: "rental",
  });
  assert.equal(rows.length, 14);
  assert.equal(rows.filter((row) => row.company.kind === "dump-trailer").length, 4);
  assert.equal(rows.every((row) => row.offer.price != null), true);
  const allowed = new Set([
    5, 8, 32, 42, 45, 50, 60, 73, 125, 295, 300, 350, 365, 380, 395, 400, 420, 425, 450, 475, 495,
    595,
  ]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/dump-trailer-vs-roll-off-dumpster/);
  assert.match(footer, /\/guides\/dump-trailer-vs-roll-off-dumpster/);
  assert.match(cities, /\/guides\/dump-trailer-vs-roll-off-dumpster/);
});

test("the Dec 8 recheck kept the same prices and the delivery guide uses those lines", async () => {
  for (const id of recheckedOnDec8) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2026-12-08");
    for (const offer of company.data.offers) assert.equal(offer.checked, "2026-12-08");
  }
  const falcon = companies.find((company) => company.id === "waste-falcon");
  assert.deepEqual(
    falcon.data.offers.map((offer) => [offer.id, offer.price, offer.status]),
    [
      ["10-yard", 365, "verified"],
      ["15-yard", 380, "verified"],
      ["15-yard-swap", 380, "verified"],
      ["20-yard", 425, "conflict"],
      ["30-yard", 475, "conflict"],
    ],
  );
  assert.match(falcon.data.summary, /same-day drop-off is often available/);
  assert.match(falcon.data.summary, /booking pages do not say that/);
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  for (const offer of tds.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  assert.match(tds.data.summary, /one to two business days/);
  assert.match(tds.data.summary, /\$100 off/);
  assert.match(tds.data.summary, /not a rental price/);
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  for (const offer of bin.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  assert.match(bin.data.summary, /same-day delivery availability/);
  assert.match(bin.data.summary, /next-day dumpster delivery/);
  const guide = await readFile(
    path.resolve("src/content/guides/same-day-or-next-day-dumpster-delivery.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  assert.match(guide, /title: Same-day or next-day dumpster delivery/);
  assert.match(guide, /bcs-junk-removal\/15-yard-3-day/);
  assert.match(guide, /waste-falcon\/30-yard/);
  assert.match(guide, /call before noon/);
  assert.match(guide, /when availability permits/);
  assert.match(guide, /one to two business days/);
  assert.match(guide, /\$100 off/);
  assert.match(guide, /not stored as a rental price/);
  assert.match(guide, /page not found/);
  assert.match(guide, /updated: "2026-12-15"/);
  assert.match(guide, /Dec 8, 2026/);
  assert.match(guide, /Dec 7, 2026/);
  assert.match(guide, /Dec 5, 2026/);
  const rows = selectOffers(companies, {
    only: "bcs-junk-removal/15-yard-3-day,bcs-junk-removal/15-yard-7-day,waste-falcon/10-yard,waste-falcon/15-yard,waste-falcon/20-yard,waste-falcon/30-yard",
    product: "rental",
  });
  assert.equal(rows.length, 6);
  assert.equal(rows.every((row) => row.offer.price != null), true);
  const allowed = new Set([
    8, 10, 25, 42, 45, 50, 60, 100, 295, 300, 350, 365, 380, 395, 400, 420, 425, 450, 475, 495, 595,
  ]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/same-day-or-next-day-dumpster-delivery/);
  assert.match(footer, /\/guides\/same-day-or-next-day-dumpster-delivery/);
  assert.match(cities, /\/guides\/same-day-or-next-day-dumpster-delivery/);
});

test("the Dec 9 recheck kept the same prices and the length guide uses printed sizes", async () => {
  for (const id of ["cti-response", "pronto-services"]) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "cti-response" ? "2027-01-01" : "2027-01-02";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const cti = companies.find((company) => company.id === "cti-response");
  for (const offer of cti.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
    assert.equal(offer.dimensions, null);
  }
  const pronto = companies.find((company) => company.id === "pronto-services");
  for (const offer of pronto.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  assert.match(pronto.data.summary, /Huntsville/);
  assert.match(pronto.data.summary, /does not publish a dollar rental rate/);
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => [offer.price, offer.perTon, offer.includedTons, offer.sizeYards]),
    [
      [300, 50, 2, null],
      [350, 50, 2, null],
      [400, 50, 2, null],
      [450, 50, 2, null],
    ],
  );
  assert.match(aggieland.data.summary, /6 to 8 pickup loads/);
  assert.equal(aggieland.data.offers[0].dimensions, null);
  const guide = await readFile(
    path.resolve("src/content/guides/how-long-is-the-dumpster.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  assert.match(guide, /title: How long is the dumpster/);
  assert.match(guide, /waste-falcon\/20-yard/);
  assert.match(guide, /waste-falcon\/10-yard/);
  assert.match(guide, /14 ft long/);
  assert.match(guide, /22 ft long/);
  assert.match(guide, /does not say which number is the length/);
  assert.match(guide, /22L x 8W x 3.5H/);
  assert.match(guide, /does not name the unit/);
  assert.match(guide, /60 feet/);
  assert.match(guide, /23 feet/);
  assert.match(guide, /6 to 8 pickup loads/);
  assert.match(guide, /did not resolve/);
  assert.match(guide, /updated: "2026-12-15"/);
  assert.match(guide, /Dec 9, 2026/);
  assert.match(guide, /Dec 8, 2026/);
  assert.match(guide, /Dec 7, 2026/);
  const priced = selectOffers(companies, {
    only: "waste-falcon/10-yard,waste-falcon/20-yard,waste-falcon/30-yard",
    product: "rental",
  });
  assert.equal(priced.length, 3);
  assert.equal(priced.every((row) => row.offer.price != null && row.offer.dimensions), true);
  const unpriced = selectOffers(companies, {
    only: "texas-disposal-systems/20-yard,only-1-rentals/30-yard,bin-there-dump-that-aggieland/4-yard",
    product: "rental",
  });
  assert.equal(unpriced.length, 3);
  assert.equal(unpriced.every((row) => row.offer.price == null && row.offer.dimensions), true);
  const allowed = new Set([
    5, 8, 32, 42, 45, 50, 60, 73, 125, 295, 300, 350, 365, 380, 395, 400, 420, 425, 450, 475, 495,
    595,
  ]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/how-long-is-the-dumpster/);
  assert.match(footer, /\/guides\/how-long-is-the-dumpster/);
  assert.match(cities, /\/guides\/how-long-is-the-dumpster/);
});

test("the Dec 10 recheck kept the same prices and the size ranking uses published rows", async () => {
  for (const id of recheckedOnDec10) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2026-12-10");
    for (const offer of company.data.offers) assert.equal(offer.checked, "2026-12-10");
  }
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  for (const offer of [...bvr.data.offers, ...tcw.data.offers]) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.equal(bcs.data.checked, "2026-12-31");
  assert.equal(bcs.data.junkRemoval.checked, "2026-12-31");
  assert.deepEqual(
    bcs.data.offers.map((offer) => [offer.price, offer.daysIncluded, offer.perTon, offer.status]),
    [
      [380, 3, 60, "verified"],
      [420, 7, 60, "verified"],
    ],
  );
  assert.deepEqual(
    bcs.data.junkRemoval.items.map((item) => item.amount),
    [125, null, 10, 650, 325, 385, null],
  );
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.equal(rocking.data.checked, "2026-12-30");
  const guide = await readFile(
    path.resolve("src/content/guides/cheapest-dumpster-by-size-brazos-valley.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  assert.match(guide, /title: Cheapest dumpster by size in the Brazos Valley/);
  assert.match(guide, /sizes: "10"/);
  assert.match(guide, /sizes: "15"/);
  assert.match(guide, /sizes: "20"/);
  assert.match(guide, /sizes: "30"/);
  assert.match(guide, /sizes: "40"/);
  assert.match(guide, /pricedOnly: true/);
  assert.match(guide, /\$295/);
  assert.match(guide, /\$365/);
  assert.match(guide, /\$380/);
  assert.match(guide, /\$395/);
  assert.match(guide, /\$425/);
  assert.match(guide, /\$475/);
  assert.match(guide, /\$495/);
  assert.match(guide, /\$595/);
  assert.match(guide, /does not pick a winner/);
  assert.match(guide, /does not state an exact yard size/);
  assert.match(guide, /did not resolve/);
  assert.match(guide, /updated: "2026-12-15"/);
  assert.match(guide, /Dec 10, 2026/);
  assert.match(guide, /Dec 8, 2026/);
  assert.match(guide, /Dec 7, 2026/);
  const rows = selectOffers(companies, { sizes: "30", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["waste-falcon", 475],
      ["rocking-h-dumpsters", 495],
    ],
  );
  const allowed = new Set([
    32, 42, 45, 50, 60, 73, 295, 300, 350, 365, 380, 395, 400, 420, 425, 450, 475, 495, 595,
  ]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/cheapest-dumpster-by-size-brazos-valley/);
  assert.match(footer, /\/guides\/cheapest-dumpster-by-size-brazos-valley/);
  assert.match(cities, /\/guides\/cheapest-dumpster-by-size-brazos-valley/);
});

test("the Dec 11 recheck kept the same prices and the two-rate guide does not pick one", async () => {
  for (const id of recheckedOnDec11) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2026-12-11");
    for (const offer of company.data.offers) assert.equal(offer.checked, "2026-12-11");
  }
  const only = companies.find((company) => company.id === "only-1-rentals");
  for (const offer of only.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  for (const offer of bin.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.deepEqual(
    rocking.data.offers.map((offer) => offer.price),
    [295, 395, 495, 595],
  );
  for (const offer of rocking.data.offers) {
    assert.equal(offer.includedTons, null);
    assert.equal(offer.perTon, null);
    assert.equal(offer.extraDay, 5);
  }
  assert.match(rocking.data.offers[1].note, /3 tons of disposal/);
  assert.match(rocking.data.offers[2].note, /6,000 lbs/);
  assert.equal(/ft|feet|foot/i.test(rocking.data.offers[0].dimensions || ""), false);
  const guide = await readFile(
    path.resolve("src/content/guides/rocking-h-32-or-73-per-ton.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  const companyPage = await readFile(path.resolve("src/pages/companies/[slug].astro"), "utf8");
  assert.match(guide, /title: Rocking H lists \$32 or \$73 per ton/);
  assert.match(guide, /companies: rocking-h-dumpsters/);
  assert.match(guide, /pricedOnly: true/);
  assert.match(guide, /does not average/);
  assert.match(guide, /does not state included tons/);
  assert.match(guide, /not the same kind of number/);
  assert.match(guide, /did not resolve/);
  assert.match(guide, /page not found/);
  assert.match(guide, /\$327/);
  assert.match(guide, /\$559/);
  assert.match(guide, /\$641/);
  assert.match(guide, /\$887/);
  assert.match(guide, /updated: "2026-12-15"/);
  assert.match(guide, /Dec 11, 2026/);
  assert.match(guide, /Dec 8, 2026/);
  assert.match(guide, /Dec 10, 2026/);
  const allowed = new Set([
    5, 32, 42, 64, 73, 84, 96, 146, 219, 295, 327, 359, 368, 380, 391, 395, 420, 423, 427, 441, 459,
    468, 475, 495, 514, 523, 527, 541, 559, 568, 587, 595, 623, 627, 641, 659, 668, 687, 723, 741,
    787, 887,
  ]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/rocking-h-32-or-73-per-ton/);
  assert.match(footer, /\/guides\/rocking-h-32-or-73-per-ton/);
  assert.match(cities, /\/guides\/rocking-h-32-or-73-per-ton/);
  assert.match(companyPage, /\/guides\/rocking-h-32-or-73-per-ton/);
});

test("the Dec 12 recheck kept the same prices and the extra fee guide uses printed fees", async () => {
  for (const id of recheckedOnDec16) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "bcs-junk-removal" ? "2026-12-31" : "2027-01-01";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const falcon = companies.find((company) => company.id === "waste-falcon");
  assert.deepEqual(
    falcon.data.offers.map((offer) => [offer.id, offer.price, offer.status]),
    [
      ["10-yard", 365, "verified"],
      ["15-yard", 380, "verified"],
      ["15-yard-swap", 380, "verified"],
      ["20-yard", 425, "conflict"],
      ["30-yard", 475, "conflict"],
    ],
  );
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  for (const offer of tds.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  assert.match(tds.data.summary, /\$100 off/);
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => offer.price),
    [300, 350, 400, 450],
  );
  assert.equal(aggieland.data.offers[0].deliveryLabel, "Included within 20 miles of 77845. $50 if farther.");
  const guide = await readFile(
    path.resolve("src/content/guides/extra-fees-tires-freon-swaps-and-travel.mdx"),
    "utf8",
  );
  const table = await readFile(path.resolve("src/components/ExtraFeesTable.astro"), "utf8");
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  const companyPage = await readFile(path.resolve("src/pages/companies/[slug].astro"), "utf8");
  assert.match(guide, /title: Extra fees by company/);
  assert.match(guide, /product: swap/);
  assert.match(guide, /pricedOnly: true/);
  assert.match(guide, /\$10 each/);
  assert.match(guide, /\$25 each/);
  assert.match(guide, /\$20 each/);
  assert.match(guide, /\$10 to \$25/);
  assert.match(guide, /\$125/);
  assert.match(guide, /\$380/);
  assert.match(guide, /\$50/);
  assert.match(guide, /Not published/);
  assert.match(guide, /does not mean the fee is free/);
  assert.match(guide, /page not found/);
  assert.match(guide, /updated: "2026-12-12"/);
  assert.match(guide, /Dec 12, 2026/);
  assert.match(table, /Tires, Freon, swaps, travel, and moving the dumpster/);
  assert.match(table, /\$10 each/);
  assert.match(table, /\$25 each/);
  assert.match(table, /\$380 for a 15-yard swap/);
  assert.match(table, /\$125 mid-rental swap/);
  assert.match(table, /Not allowed/);
  const allowed = new Set([
    8, 10, 20, 25, 42, 45, 50, 125, 295, 300, 350, 365, 380, 395, 400, 420, 425, 450, 475, 495, 595,
    77845,
  ]);
  for (const match of `${guide}\n${table}`.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.equal(table.includes("\u2014") || table.includes("\u2013"), false);
  assert.match(header, /\/guides\/extra-fees-tires-freon-swaps-and-travel/);
  assert.match(footer, /\/guides\/extra-fees-tires-freon-swaps-and-travel/);
  assert.match(cities, /\/guides\/extra-fees-tires-freon-swaps-and-travel/);
  assert.match(companyPage, /\/guides\/extra-fees-tires-freon-swaps-and-travel/);
  const swaps = selectOffers(companies, { product: "swap", pricedOnly: true });
  assert.deepEqual(
    swaps.map((row) => [row.companyId, row.offer.price]),
    [["waste-falcon", 380]],
  );
});

test("Hearne lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/hearne.json"), "utf8"));
  assert.equal(city.name, "Hearne");
  assert.equal(city.order, 7);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.match(city.summary, /Dec 25, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "rocking-h-dumpsters",
    "cti-response",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("hearne");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "hearne", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const pronto = companies.find((company) => company.id === "pronto-services");
  const only = companies.find((company) => company.id === "only-1-rentals");
  assert.equal(bcs.data.cities.includes("hearne"), false);
  assert.equal(bvr.data.cities.includes("hearne"), false);
  assert.equal(falcon.data.cities.includes("hearne"), false);
  assert.equal(aggieland.data.cities.includes("hearne"), false);
  assert.equal(pronto.data.cities.includes("hearne"), false);
  assert.equal(only.data.cities.includes("hearne"), false);
  assert.equal(bvr.data.checked, "2026-12-31");
  assert.equal(only.data.checked, "2027-01-02");
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  assert.equal(tcw.data.checked, "2026-12-30");
  for (const offer of bvr.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
    assert.equal(offer.checked, "2026-12-31");
  }
  for (const offer of tcw.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
    assert.equal(offer.checked, "2026-12-30");
  }
  for (const offer of only.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
    assert.equal(offer.checked, "2027-01-02");
  }
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/hearne/);
  assert.match(footer, /\/cities\/hearne/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("Madisonville lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/madisonville.json"), "utf8"));
  assert.equal(city.name, "Madisonville");
  assert.equal(city.order, 8);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.match(city.summary, /Dec 22, 2026/);
  assert.match(city.summary, /Jan 1, 2027/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "rocking-h-dumpsters",
    "cti-response",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("madisonville");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "madisonville", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const pronto = companies.find((company) => company.id === "pronto-services");
  const only = companies.find((company) => company.id === "only-1-rentals");
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  assert.equal(bcs.data.cities.includes("madisonville"), false);
  assert.equal(bvr.data.cities.includes("madisonville"), false);
  assert.equal(falcon.data.cities.includes("madisonville"), false);
  assert.equal(aggieland.data.cities.includes("madisonville"), false);
  assert.equal(pronto.data.cities.includes("madisonville"), false);
  assert.equal(only.data.cities.includes("madisonville"), false);
  assert.equal(bin.data.cities.includes("madisonville"), false);
  assert.equal(aggieland.data.checked, "2027-01-02");
  assert.equal(bin.data.checked, "2026-12-31");
  for (const offer of aggieland.data.offers) assert.equal(offer.checked, "2027-01-02");
  for (const offer of bin.data.offers) assert.equal(offer.checked, "2026-12-31");
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/madisonville/);
  assert.match(footer, /\/cities\/madisonville/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 16 recheck kept the same prices and the 10-day guide uses those rows", async () => {
  for (const id of recheckedOnDec16) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "bcs-junk-removal" ? "2026-12-31" : "2027-01-01";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.equal(bcs.data.junkRemoval.checked, "2026-12-31");
  assert.equal(bcs.data.checked, "2026-12-31");
  assert.deepEqual(
    bcs.data.offers.map((offer) => [offer.price, offer.daysIncluded, offer.perTon]),
    [
      [380, 3, 60],
      [420, 7, 60],
    ],
  );
  const falcon = companies.find((company) => company.id === "waste-falcon");
  assert.deepEqual(
    falcon.data.offers.map((offer) => [offer.id, offer.price, offer.daysIncluded, offer.status]),
    [
      ["10-yard", 365, null, "verified"],
      ["15-yard", 380, null, "verified"],
      ["15-yard-swap", 380, null, "verified"],
      ["20-yard", 425, 7, "conflict"],
      ["30-yard", 475, 10, "conflict"],
    ],
  );
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  for (const offer of tds.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const rows = selectOffers(companies, {
    days: 10,
    pricedOnly: true,
    exactDays: true,
    product: "rental",
  });
  assert.deepEqual(
    rows
      .map((row) => [row.companyId, row.offer.price, row.offer.daysIncluded])
      .sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295, 10],
      ["rocking-h-dumpsters", 395, 10],
      ["waste-falcon", 475, 10],
      ["rocking-h-dumpsters", 495, 10],
      ["rocking-h-dumpsters", 595, 10],
    ],
  );
  const guide = await readFile(path.resolve("src/content/guides/10-day-dumpster-prices.mdx"), "utf8");
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  const companyPage = await readFile(path.resolve("src/pages/companies/[slug].astro"), "utf8");
  assert.match(guide, /title: 10-day dumpster prices in the Brazos Valley/);
  assert.match(guide, /days: 10/);
  assert.match(guide, /pricedOnly: true/);
  assert.match(guide, /exactDays: true/);
  assert.match(guide, /\$475/);
  assert.match(guide, /\$495/);
  assert.match(guide, /\$559/);
  assert.match(guide, /\$20 lower/);
  assert.match(guide, /does not say what days 8, 9, and 10 cost/);
  assert.match(guide, /page not found/);
  assert.match(guide, /no dollar amount/);
  assert.match(guide, /updated: "2026-12-16"/);
  assert.match(guide, /Dec 16, 2026/);
  assert.match(guide, /Dec 15, 2026/);
  const allowed = new Set([
    5, 8, 20, 32, 42, 45, 60, 73, 84, 295, 300, 350, 365, 380, 395, 400, 420, 425, 450, 475, 495,
    559, 595,
  ]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/10-day-dumpster-prices/);
  assert.match(footer, /\/guides\/10-day-dumpster-prices/);
  assert.match(cities, /\/guides\/10-day-dumpster-prices/);
  assert.match(companyPage, /\/guides\/10-day-dumpster-prices/);
});

test("the Dec 17 recheck kept the same prices and the per-day guide divides published rows", async () => {
  for (const id of recheckedOnDec17) {
    const company = companies.find((item) => item.id === id);
    const expected = company.id === "bvr-waste-and-recycling" ? "2026-12-31" : company.id === "cti-response" ? "2027-01-01" : "2027-01-02";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) {
      assert.equal(offer.checked, expected);
      assert.equal(offer.price, null);
      assert.equal(offer.status, "quote");
    }
  }
  const pronto = companies.find((company) => company.id === "pronto-services");
  assert.deepEqual(
    pronto.data.offers.map((offer) => [offer.sizeYards, offer.weightLimitTons]),
    [
      [20, 4],
      [30, 5],
      [40, 6],
    ],
  );
  const rows = selectOffers(companies, {
    only: "aggieland-dumpster-rentals/1-day,aggieland-dumpster-rentals/2-day,aggieland-dumpster-rentals/3-day,aggieland-dumpster-rentals/7-day,bcs-junk-removal/15-yard-3-day,bcs-junk-removal/15-yard-7-day,waste-falcon/20-yard,waste-falcon/30-yard,rocking-h-dumpsters/10-yard,rocking-h-dumpsters/20-yard,rocking-h-dumpsters/30-yard,rocking-h-dumpsters/40-yard",
    product: "rental",
  });
  assert.equal(rows.length, 12);
  assert.equal(rows.every((row) => row.offer.price != null && row.offer.daysIncluded != null), true);
  const guide = await readFile(
    path.resolve("src/content/guides/price-per-day-published-dumpster-rental.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  const companyPage = await readFile(path.resolve("src/pages/companies/[slug].astro"), "utf8");
  assert.match(guide, /title: Price per day from the published rental/);
  assert.match(guide, /\$29\.50 per included day/);
  assert.match(guide, /\$47\.50 per included day/);
  assert.match(guide, /\$60 per included day/);
  assert.match(guide, /one third of a cent is left over/);
  assert.match(guide, /two thirds of a cent is left over/);
  assert.match(guide, /4 cents under \$450/);
  assert.match(guide, /3 cents under \$425/);
  assert.match(guide, /does not list the days/);
  assert.match(guide, /A county is not stored as the city/);
  assert.match(guide, /updated: "2026-12-17"/);
  assert.match(guide, /Dec 17, 2026/);
  const allowed = new Set([
    5, 8, 10, 29, 32, 39, 40, 42, 47, 49, 59, 60, 64, 73, 84, 100, 120, 126, 133, 150, 175, 295, 300,
    350, 365, 380, 395, 400, 420, 424, 425, 449, 450, 475, 495, 540, 559, 595,
  ]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/price-per-day-published-dumpster-rental/);
  assert.match(footer, /\/guides\/price-per-day-published-dumpster-rental/);
  assert.match(cities, /\/guides\/price-per-day-published-dumpster-rental/);
  assert.match(companyPage, /\/guides\/price-per-day-published-dumpster-rental/);
});

test("the Dec 18 recheck kept the same prices and the call for quote guide lists those rows", async () => {
  for (const id of ["only-1-rentals", "texas-commercial-waste"]) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "only-1-rentals" ? "2027-01-02" : "2026-12-30";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => [offer.daysIncluded, offer.price, offer.includedTons, offer.perTon]),
    [
      [1, 300, 2, 50],
      [2, 350, 2, 50],
      [3, 400, 2, 50],
      [7, 450, 2, 50],
    ],
  );
  const only = companies.find((company) => company.id === "only-1-rentals");
  for (const offer of only.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.daysIncluded, 14);
    assert.equal(offer.includedTons, 4);
    assert.equal(offer.status, "quote");
  }
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  assert.deepEqual(
    tcw.data.offers.map((offer) => offer.sizeYards),
    [20, 30, 40],
  );
  const quoteIds = [
    "bin-there-dump-that-aggieland",
    "bvr-waste-and-recycling",
    "cti-response",
    "only-1-rentals",
    "pronto-services",
    "texas-commercial-waste",
    "texas-disposal-systems",
  ];
  const rows = selectOffers(companies, {
    companies: quoteIds.join(","),
    quotesOnly: true,
    product: "rental",
  });
  assert.equal(rows.length, 24);
  assert.equal(rows.every((row) => row.offer.price == null && row.offer.status === "quote"), true);
  const guide = await readFile(
    path.resolve("src/content/guides/call-for-quote-dumpster-companies-what-to-ask.mdx"),
    "utf8",
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  const cities = await readFile(path.resolve("src/pages/cities/[slug].astro"), "utf8");
  const companyPage = await readFile(path.resolve("src/pages/companies/[slug].astro"), "utf8");
  assert.match(guide, /title: What to ask a call for quote dumpster company/);
  assert.match(guide, /quotesOnly: true/);
  assert.match(guide, /order: 21/);
  assert.match(guide, /featured: true/);
  assert.match(guide, /updated: "2026-12-18"/);
  assert.match(guide, /14 days/);
  assert.match(guide, /4 tons/);
  assert.match(guide, /936-825-2444/);
  assert.match(guide, /\$100 off/);
  assert.match(guide, /not a rental price/);
  assert.match(guide, /Dec 18, 2026/);
  const allowed = new Set([50, 100, 125, 300, 350, 400, 450]);
  for (const match of guide.matchAll(/\$(\d+)/g)) {
    assert.equal(allowed.has(Number(match[1])), true, `unexpected dollar amount ${match[1]}`);
  }
  assert.equal(guide.includes("\u2014") || guide.includes("\u2013"), false);
  assert.match(header, /\/guides\/call-for-quote-dumpster-companies-what-to-ask/);
  assert.match(footer, /\/guides\/call-for-quote-dumpster-companies-what-to-ask/);
  assert.match(cities, /\/guides\/call-for-quote-dumpster-companies-what-to-ask/);
  assert.match(companyPage, /\/guides\/call-for-quote-dumpster-companies-what-to-ask/);
});

test("Somerville lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/somerville.json"), "utf8"));
  assert.equal(city.name, "Somerville");
  assert.equal(city.order, 9);
  assert.match(city.summary, /\$380/);
  assert.match(city.summary, /\$420/);
  assert.match(city.summary, /Dec 31, 2026/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "bcs-junk-removal",
    "bin-there-dump-that-aggieland",
    "bvr-waste-and-recycling",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("somerville");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "somerville", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort(),
    [
      ["bcs-junk-removal", 380],
      ["bcs-junk-removal", 420],
    ].sort(),
  );
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const cti = companies.find((company) => company.id === "cti-response");
  const pronto = companies.find((company) => company.id === "pronto-services");
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  const only = companies.find((company) => company.id === "only-1-rentals");
  assert.equal(rocking.data.cities.includes("somerville"), false);
  assert.equal(falcon.data.cities.includes("somerville"), false);
  assert.equal(aggieland.data.cities.includes("somerville"), false);
  assert.equal(cti.data.cities.includes("somerville"), false);
  assert.equal(pronto.data.cities.includes("somerville"), false);
  assert.equal(tds.data.cities.includes("somerville"), false);
  assert.equal(only.data.cities.includes("somerville"), false);
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/somerville/);
  assert.match(footer, /\/cities\/somerville/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 19 recheck kept the same prices and moved only the dumpster dates", () => {
  for (const id of recheckedOnDec19) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "rocking-h-dumpsters" ? "2026-12-30" : "2026-12-31";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  for (const offer of bin.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.deepEqual(
    rocking.data.offers.map((offer) => offer.price),
    [295, 395, 495, 595],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.deepEqual(
    bcs.data.offers.map((offer) => [offer.price, offer.daysIncluded, offer.perTon]),
    [
      [380, 3, 60],
      [420, 7, 60],
    ],
  );
  assert.equal(bcs.data.junkRemoval.checked, "2026-12-31");
});

test("Franklin lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/franklin.json"), "utf8"));
  assert.equal(city.name, "Franklin");
  assert.equal(city.order, 10);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 20, 2026/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.match(city.summary, /Dec 25, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "rocking-h-dumpsters",
    "cti-response",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("franklin");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "franklin", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const pronto = companies.find((company) => company.id === "pronto-services");
  const only = companies.find((company) => company.id === "only-1-rentals");
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  assert.equal(bcs.data.cities.includes("franklin"), false);
  assert.equal(bvr.data.cities.includes("franklin"), false);
  assert.equal(falcon.data.cities.includes("franklin"), false);
  assert.equal(aggieland.data.cities.includes("franklin"), false);
  assert.equal(pronto.data.cities.includes("franklin"), false);
  assert.equal(only.data.cities.includes("franklin"), false);
  assert.equal(bin.data.cities.includes("franklin"), false);
  assert.equal(tds.data.cities.includes("franklin"), false);
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/franklin/);
  assert.match(footer, /\/cities\/franklin/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 20 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnDec20) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "bvr-waste-and-recycling" ? "2026-12-31" : "2027-01-01";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const falcon = companies.find((company) => company.id === "waste-falcon");
  assert.deepEqual(
    falcon.data.offers.map((offer) => [offer.id, offer.price, offer.daysIncluded, offer.status]),
    [
      ["10-yard", 365, null, "verified"],
      ["15-yard", 380, null, "verified"],
      ["15-yard-swap", 380, null, "verified"],
      ["20-yard", 425, 7, "conflict"],
      ["30-yard", 475, 10, "conflict"],
    ],
  );
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  for (const offer of tds.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  for (const offer of bvr.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
});

test("Calvert lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/calvert.json"), "utf8"));
  assert.equal(city.name, "Calvert");
  assert.equal(city.order, 11);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 21, 2026/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "rocking-h-dumpsters",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("calvert");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "calvert", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const pronto = companies.find((company) => company.id === "pronto-services");
  const only = companies.find((company) => company.id === "only-1-rentals");
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  const cti = companies.find((company) => company.id === "cti-response");
  assert.equal(bcs.data.cities.includes("calvert"), false);
  assert.equal(bvr.data.cities.includes("calvert"), false);
  assert.equal(falcon.data.cities.includes("calvert"), false);
  assert.equal(aggieland.data.cities.includes("calvert"), false);
  assert.equal(pronto.data.cities.includes("calvert"), false);
  assert.equal(only.data.cities.includes("calvert"), false);
  assert.equal(bin.data.cities.includes("calvert"), false);
  assert.equal(tds.data.cities.includes("calvert"), false);
  assert.equal(cti.data.cities.includes("calvert"), false);
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/calvert/);
  assert.match(footer, /\/cities\/calvert/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 21 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnDec21) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "aggieland-dumpster-rentals" ? "2027-01-02" : id === "cti-response" ? "2027-01-01" : "2027-01-02";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const cti = companies.find((company) => company.id === "cti-response");
  for (const offer of cti.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const pronto = companies.find((company) => company.id === "pronto-services");
  for (const offer of pronto.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => [offer.daysIncluded, offer.price, offer.includedTons, offer.perTon]),
    [
      [1, 300, 2, 50],
      [2, 350, 2, 50],
      [3, 400, 2, 50],
      [7, 450, 2, 50],
    ],
  );
});

test("Bremond lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/bremond.json"), "utf8"));
  assert.equal(city.name, "Bremond");
  assert.equal(city.order, 12);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 22, 2026/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "rocking-h-dumpsters",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("bremond");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "bremond", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const pronto = companies.find((company) => company.id === "pronto-services");
  const only = companies.find((company) => company.id === "only-1-rentals");
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  const cti = companies.find((company) => company.id === "cti-response");
  assert.equal(bcs.data.cities.includes("bremond"), false);
  assert.equal(bvr.data.cities.includes("bremond"), false);
  assert.equal(falcon.data.cities.includes("bremond"), false);
  assert.equal(aggieland.data.cities.includes("bremond"), false);
  assert.equal(pronto.data.cities.includes("bremond"), false);
  assert.equal(only.data.cities.includes("bremond"), false);
  assert.equal(bin.data.cities.includes("bremond"), false);
  assert.equal(tds.data.cities.includes("bremond"), false);
  assert.equal(cti.data.cities.includes("bremond"), false);
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/bremond/);
  assert.match(footer, /\/cities\/bremond/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 22 recheck kept the same prices and moved only the dumpster dates", () => {
  for (const id of recheckedOnDec22) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "bcs-junk-removal" ? "2026-12-31" : id === "only-1-rentals" ? "2027-01-02" : "2026-12-30";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const only = companies.find((company) => company.id === "only-1-rentals");
  for (const offer of only.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
    assert.equal(offer.includedTons, 4);
    assert.equal(offer.daysIncluded, 14);
  }
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  for (const offer of tcw.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  assert.equal(tcw.data.cities.includes("bremond"), true);
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.deepEqual(
    bcs.data.offers.map((offer) => [offer.price, offer.daysIncluded, offer.perTon]),
    [
      [380, 3, 60],
      [420, 7, 60],
    ],
  );
  assert.equal(bcs.data.junkRemoval.checked, "2026-12-31");
});

test("Kurten lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/kurten.json"), "utf8"));
  assert.equal(city.name, "Kurten");
  assert.equal(city.order, 13);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 31, 2026/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.match(city.summary, /Jan 1, 2027/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "rocking-h-dumpsters",
    "bin-there-dump-that-aggieland",
    "texas-commercial-waste",
    "texas-disposal-systems",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("kurten");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "kurten", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const pronto = companies.find((company) => company.id === "pronto-services");
  const only = companies.find((company) => company.id === "only-1-rentals");
  const cti = companies.find((company) => company.id === "cti-response");
  assert.equal(bcs.data.cities.includes("kurten"), false);
  assert.equal(bvr.data.cities.includes("kurten"), false);
  assert.equal(falcon.data.cities.includes("kurten"), false);
  assert.equal(aggieland.data.cities.includes("kurten"), false);
  assert.equal(pronto.data.cities.includes("kurten"), false);
  assert.equal(only.data.cities.includes("kurten"), false);
  assert.equal(cti.data.cities.includes("kurten"), false);
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/kurten/);
  assert.match(footer, /\/cities\/kurten/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 23 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnDec23) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "rocking-h-dumpsters" ? "2026-12-30" : "2026-12-31";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  for (const offer of bin.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  assert.equal(bin.data.cities.includes("kurten"), true);
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.deepEqual(
    rocking.data.offers.map((offer) => offer.price),
    [295, 395, 495, 595],
  );
  assert.equal(rocking.data.cities.includes("kurten"), true);
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  for (const offer of bvr.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  assert.equal(tcw.data.cities.includes("kurten"), true);
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  assert.equal(tds.data.cities.includes("kurten"), true);
});

test("Centerville lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/centerville.json"), "utf8"));
  assert.equal(city.name, "Centerville");
  assert.equal(city.order, 14);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 24, 2026/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "rocking-h-dumpsters",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("centerville");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "centerville", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const pronto = companies.find((company) => company.id === "pronto-services");
  const only = companies.find((company) => company.id === "only-1-rentals");
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  const cti = companies.find((company) => company.id === "cti-response");
  assert.equal(bcs.data.cities.includes("centerville"), false);
  assert.equal(bvr.data.cities.includes("centerville"), false);
  assert.equal(falcon.data.cities.includes("centerville"), false);
  assert.equal(aggieland.data.cities.includes("centerville"), false);
  assert.equal(pronto.data.cities.includes("centerville"), false);
  assert.equal(only.data.cities.includes("centerville"), false);
  assert.equal(bin.data.cities.includes("centerville"), false);
  assert.equal(tds.data.cities.includes("centerville"), false);
  assert.equal(cti.data.cities.includes("centerville"), false);
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/centerville/);
  assert.match(footer, /\/cities\/centerville/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 24 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnDec24) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "aggieland-dumpster-rentals" ? "2027-01-02" : "2027-01-01";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  for (const offer of tds.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const falcon = companies.find((company) => company.id === "waste-falcon");
  assert.deepEqual(
    falcon.data.offers.map((offer) => [offer.id, offer.price, offer.daysIncluded, offer.status]),
    [
      ["10-yard", 365, null, "verified"],
      ["15-yard", 380, null, "verified"],
      ["15-yard-swap", 380, null, "verified"],
      ["20-yard", 425, 7, "conflict"],
      ["30-yard", 475, 10, "conflict"],
    ],
  );
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => [offer.daysIncluded, offer.price, offer.includedTons, offer.perTon]),
    [
      [1, 300, 2, 50],
      [2, 350, 2, 50],
      [3, 400, 2, 50],
      [7, 450, 2, 50],
    ],
  );
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.equal(rocking.data.cities.includes("centerville"), true);
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  assert.equal(tcw.data.cities.includes("centerville"), true);
});

test("Bedias lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/bedias.json"), "utf8"));
  assert.equal(city.name, "Bedias");
  assert.equal(city.order, 15);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 25, 2026/);
  assert.match(city.summary, /Dec 31, 2026/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "rocking-h-dumpsters",
    "texas-commercial-waste",
    "bvr-waste-and-recycling",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("bedias");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "bedias", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const pronto = companies.find((company) => company.id === "pronto-services");
  const only = companies.find((company) => company.id === "only-1-rentals");
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  const cti = companies.find((company) => company.id === "cti-response");
  assert.equal(bcs.data.cities.includes("bedias"), false);
  assert.equal(falcon.data.cities.includes("bedias"), false);
  assert.equal(aggieland.data.cities.includes("bedias"), false);
  assert.equal(pronto.data.cities.includes("bedias"), false);
  assert.equal(only.data.cities.includes("bedias"), false);
  assert.equal(bin.data.cities.includes("bedias"), false);
  assert.equal(tds.data.cities.includes("bedias"), false);
  assert.equal(cti.data.cities.includes("bedias"), false);
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/bedias/);
  assert.match(footer, /\/cities\/bedias/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 25 recheck kept the same prices and moved only the dumpster dates", () => {
  for (const id of recheckedOnDec25) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "bcs-junk-removal" ? "2026-12-31" : id === "cti-response" ? "2027-01-01" : "2027-01-02";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const cti = companies.find((company) => company.id === "cti-response");
  for (const offer of cti.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const pronto = companies.find((company) => company.id === "pronto-services");
  for (const offer of pronto.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.deepEqual(
    bcs.data.offers.map((offer) => [offer.price, offer.daysIncluded, offer.perTon]),
    [
      [380, 3, 60],
      [420, 7, 60],
    ],
  );
  assert.equal(bcs.data.junkRemoval.checked, "2026-12-31");
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.equal(rocking.data.cities.includes("bedias"), true);
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  assert.equal(tcw.data.cities.includes("bedias"), true);
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  assert.equal(bvr.data.cities.includes("bedias"), true);
});

test("Buffalo lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/buffalo.json"), "utf8"));
  assert.equal(city.name, "Buffalo");
  assert.equal(city.order, 16);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set([
    "rocking-h-dumpsters",
    "texas-commercial-waste",
  ]);
  for (const company of companies) {
    const serves = company.data.cities.includes("buffalo");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "buffalo", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  const falcon = companies.find((company) => company.id === "waste-falcon");
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  const pronto = companies.find((company) => company.id === "pronto-services");
  const only = companies.find((company) => company.id === "only-1-rentals");
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  const cti = companies.find((company) => company.id === "cti-response");
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  assert.equal(bcs.data.cities.includes("buffalo"), false);
  assert.equal(falcon.data.cities.includes("buffalo"), false);
  assert.equal(aggieland.data.cities.includes("buffalo"), false);
  assert.equal(pronto.data.cities.includes("buffalo"), false);
  assert.equal(only.data.cities.includes("buffalo"), false);
  assert.equal(bin.data.cities.includes("buffalo"), false);
  assert.equal(tds.data.cities.includes("buffalo"), false);
  assert.equal(cti.data.cities.includes("buffalo"), false);
  assert.equal(bvr.data.cities.includes("buffalo"), false);
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/buffalo/);
  assert.match(footer, /\/cities\/buffalo/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 26 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnDec26) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "only-1-rentals" ? "2027-01-02" : "2026-12-30";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const only = companies.find((company) => company.id === "only-1-rentals");
  for (const offer of only.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
    assert.equal(offer.includedTons, 4);
    assert.equal(offer.daysIncluded, 14);
  }
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  for (const offer of tcw.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.deepEqual(
    rocking.data.offers.map((offer) => offer.price),
    [295, 395, 495, 595],
  );
  assert.equal(rocking.data.cities.includes("buffalo"), true);
  assert.equal(tcw.data.cities.includes("buffalo"), true);
});

test("Normangee lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/normangee.json"), "utf8"));
  assert.equal(city.name, "Normangee");
  assert.equal(city.order, 17);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.match(city.summary, /Dec 27, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set(["rocking-h-dumpsters"]);
  for (const company of companies) {
    const serves = company.data.cities.includes("normangee");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "normangee", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/normangee/);
  assert.match(footer, /\/cities\/normangee/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 27 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnDec27) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "aggieland-dumpster-rentals" ? "2027-01-02" : "2026-12-31";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => offer.price),
    [300, 350, 400, 450],
  );
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  for (const offer of bin.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  for (const offer of bvr.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.equal(rocking.data.cities.includes("normangee"), true);
});

test("Wheelock lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/wheelock.json"), "utf8"));
  assert.equal(city.name, "Wheelock");
  assert.equal(city.order, 18);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.match(city.summary, /Dec 28, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set(["rocking-h-dumpsters", "texas-commercial-waste"]);
  for (const company of companies) {
    const serves = company.data.cities.includes("wheelock");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "wheelock", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/wheelock/);
  assert.match(footer, /\/cities\/wheelock/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 28 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnDec28) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "bcs-junk-removal" ? "2026-12-31" : "2027-01-01";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  for (const offer of tds.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const falcon = companies.find((company) => company.id === "waste-falcon");
  assert.deepEqual(
    falcon.data.offers.map((offer) => offer.price),
    [365, 380, 380, 425, 475],
  );
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.deepEqual(
    bcs.data.offers.map((offer) => offer.price),
    [380, 420],
  );
  assert.equal(bcs.data.junkRemoval.checked, "2026-12-31");
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.equal(rocking.data.cities.includes("wheelock"), true);
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  assert.equal(tcw.data.cities.includes("wheelock"), true);
});

test("Wixon Valley lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/wixon-valley.json"), "utf8"));
  assert.equal(city.name, "Wixon Valley");
  assert.equal(city.order, 19);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.match(city.summary, /Dec 29, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set(["rocking-h-dumpsters", "texas-commercial-waste"]);
  for (const company of companies) {
    const serves = company.data.cities.includes("wixon-valley");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "wixon-valley", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/wixon-valley/);
  assert.match(footer, /\/cities\/wixon-valley/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 29 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnDec29) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "cti-response" ? "2027-01-01" : "2027-01-02";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) {
      assert.equal(offer.checked, expected);
      assert.equal(offer.price, null);
      assert.equal(offer.status, "quote");
    }
  }
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.equal(rocking.data.cities.includes("wixon-valley"), true);
  assert.equal(rocking.data.checked, "2026-12-30");
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  assert.equal(tcw.data.cities.includes("wixon-valley"), true);
  assert.equal(tcw.data.checked, "2026-12-30");
});

test("Jewett lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/jewett.json"), "utf8"));
  assert.equal(city.name, "Jewett");
  assert.equal(city.order, 20);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set(["rocking-h-dumpsters", "texas-commercial-waste"]);
  for (const company of companies) {
    const serves = company.data.cities.includes("jewett");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "jewett", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/jewett/);
  assert.match(footer, /\/cities\/jewett/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 30 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnDec30) {
    const company = companies.find((item) => item.id === id);
    const expected = id === "aggieland-dumpster-rentals" ? "2027-01-02" : "2026-12-30";
    assert.equal(company.data.checked, expected);
    for (const offer of company.data.offers) assert.equal(offer.checked, expected);
  }
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.deepEqual(
    rocking.data.offers.map((offer) => offer.price),
    [295, 395, 495, 595],
  );
  assert.equal(rocking.data.cities.includes("jewett"), true);
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  for (const offer of tcw.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  assert.equal(tcw.data.cities.includes("jewett"), true);
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => offer.price),
    [300, 350, 400, 450],
  );
});

test("North Zulch lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/north-zulch.json"), "utf8"));
  assert.equal(city.name, "North Zulch");
  assert.equal(city.order, 21);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Dec 31, 2026/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set(["rocking-h-dumpsters"]);
  for (const company of companies) {
    const serves = company.data.cities.includes("north-zulch");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "north-zulch", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/north-zulch/);
  assert.match(footer, /\/cities\/north-zulch/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Dec 31 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnDec31) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2026-12-31");
    for (const offer of company.data.offers) assert.equal(offer.checked, "2026-12-31");
  }
  const bin = companies.find((company) => company.id === "bin-there-dump-that-aggieland");
  for (const offer of bin.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const bvr = companies.find((company) => company.id === "bvr-waste-and-recycling");
  for (const offer of bvr.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const bcs = companies.find((company) => company.id === "bcs-junk-removal");
  assert.deepEqual(
    bcs.data.offers.map((offer) => offer.price),
    [380, 420],
  );
  assert.equal(bcs.data.junkRemoval.checked, "2026-12-31");
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.equal(rocking.data.cities.includes("north-zulch"), true);
  assert.equal(rocking.data.checked, "2026-12-30");
});

test("Marquez lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/marquez.json"), "utf8"));
  assert.equal(city.name, "Marquez");
  assert.equal(city.order, 22);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Jan 1, 2027/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set(["rocking-h-dumpsters", "texas-commercial-waste"]);
  for (const company of companies) {
    const serves = company.data.cities.includes("marquez");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "marquez", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/marquez/);
  assert.match(footer, /\/cities\/marquez/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Jan 1 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnJan1) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2027-01-01");
    for (const offer of company.data.offers) assert.equal(offer.checked, "2027-01-01");
  }
  const tds = companies.find((company) => company.id === "texas-disposal-systems");
  for (const offer of tds.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const falcon = companies.find((company) => company.id === "waste-falcon");
  assert.deepEqual(
    falcon.data.offers.map((offer) => [offer.id, offer.price, offer.status]),
    [
      ["10-yard", 365, "verified"],
      ["15-yard", 380, "verified"],
      ["15-yard-swap", 380, "verified"],
      ["20-yard", 425, "conflict"],
      ["30-yard", 475, "conflict"],
    ],
  );
  const cti = companies.find((company) => company.id === "cti-response");
  for (const offer of cti.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.equal(rocking.data.cities.includes("marquez"), true);
  assert.equal(rocking.data.checked, "2026-12-30");
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  assert.equal(tcw.data.cities.includes("marquez"), true);
  assert.equal(tcw.data.checked, "2026-12-30");
});

test("Leona lists only companies whose own pages name the town", async () => {
  const city = JSON.parse(await readFile(path.resolve("src/data/cities/leona.json"), "utf8"));
  assert.equal(city.name, "Leona");
  assert.equal(city.order, 23);
  assert.match(city.summary, /\$295/);
  assert.match(city.summary, /\$595/);
  assert.match(city.summary, /Jan 2, 2027/);
  assert.match(city.summary, /Dec 30, 2026/);
  assert.equal(city.faqs.length >= 4, true);
  const named = new Set(["rocking-h-dumpsters", "texas-commercial-waste"]);
  for (const company of companies) {
    const serves = company.data.cities.includes("leona");
    assert.equal(serves, named.has(company.id), company.id);
  }
  const rows = selectOffers(companies, { city: "leona", pricedOnly: true, product: "rental" });
  assert.deepEqual(
    rows.map((row) => [row.companyId, row.offer.price]).sort((a, b) => a[1] - b[1]),
    [
      ["rocking-h-dumpsters", 295],
      ["rocking-h-dumpsters", 395],
      ["rocking-h-dumpsters", 495],
      ["rocking-h-dumpsters", 595],
    ],
  );
  const header = await readFile(path.resolve("src/components/Header.astro"), "utf8");
  const footer = await readFile(path.resolve("src/components/Footer.astro"), "utf8");
  assert.match(header, /\/cities\/leona/);
  assert.match(footer, /\/cities\/leona/);
  const blob = JSON.stringify(city);
  assert.equal(blob.includes("\u2014") || blob.includes("\u2013"), false);
});

test("the Jan 2 recheck kept the same prices and moved only the checked dates", () => {
  for (const id of recheckedOnJan2) {
    const company = companies.find((item) => item.id === id);
    assert.equal(company.data.checked, "2027-01-02");
    for (const offer of company.data.offers) assert.equal(offer.checked, "2027-01-02");
  }
  const only = companies.find((company) => company.id === "only-1-rentals");
  for (const offer of only.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
    assert.equal(offer.includedTons, 4);
    assert.equal(offer.daysIncluded, 14);
  }
  const pronto = companies.find((company) => company.id === "pronto-services");
  for (const offer of pronto.data.offers) {
    assert.equal(offer.price, null);
    assert.equal(offer.status, "quote");
  }
  const aggieland = companies.find((company) => company.id === "aggieland-dumpster-rentals");
  assert.deepEqual(
    aggieland.data.offers.map((offer) => [offer.daysIncluded, offer.price, offer.includedTons, offer.perTon]),
    [
      [1, 300, 2, 50],
      [2, 350, 2, 50],
      [3, 400, 2, 50],
      [7, 450, 2, 50],
    ],
  );
  const rocking = companies.find((company) => company.id === "rocking-h-dumpsters");
  assert.equal(rocking.data.cities.includes("leona"), true);
  assert.equal(rocking.data.checked, "2026-12-30");
  const tcw = companies.find((company) => company.id === "texas-commercial-waste");
  assert.equal(tcw.data.cities.includes("leona"), true);
  assert.equal(tcw.data.checked, "2026-12-30");
});
