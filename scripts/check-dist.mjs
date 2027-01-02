import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist");
const base = process.env.PUBLIC_BASE_PATH || "/dumpster-price-check";
const normalized = base.endsWith("/") && base.length > 1 ? base.slice(0, -1) : base;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

const files = await walk(dist);
const pages = new Map();
for (const file of files) {
  pages.set(path.relative(dist, file), await readFile(file, "utf8"));
}

function must(rel) {
  const html = pages.get(rel);
  if (!html) {
    console.error(`Missing built page: ${rel}`);
    process.exit(1);
  }
  return html;
}

const about = path.join("about", "index.html");
const weekend = path.join("guides", "1-3-day-weekend-dumpster-prices", "index.html");
const week = path.join("guides", "cheapest-7-day-dumpster-brazos-valley", "index.html");
const included = path.join("guides", "whats-included-dumpster-rental", "index.html");
const versus = path.join("guides", "dumpster-vs-junk-removal", "index.html");
const materials = path.join("guides", "what-can-you-put-in-a-dumpster", "index.html");
const tons = path.join("guides", "what-extra-tons-cost", "index.html");
const projectSize = path.join("guides", "what-size-dumpster-for-a-roof-remodel-or-cleanout", "index.html");
const placement = path.join("guides", "where-to-put-a-dumpster-college-station-bryan", "index.html");
const largeSizes = path.join("guides", "30-vs-40-yard-dumpsters", "index.html");
const trailer = path.join("guides", "dump-trailer-vs-roll-off-dumpster", "index.html");
const required = [
  "index.html",
  path.join("cities", "college-station", "index.html"),
  path.join("cities", "bryan", "index.html"),
  path.join("cities", "brenham", "index.html"),
  path.join("cities", "somerville", "index.html"),
  path.join("cities", "franklin", "index.html"),
  path.join("cities", "calvert", "index.html"),
  path.join("cities", "bremond", "index.html"),
  path.join("cities", "kurten", "index.html"),
  path.join("cities", "centerville", "index.html"),
  path.join("cities", "bedias", "index.html"),
  path.join("cities", "buffalo", "index.html"),
  path.join("cities", "normangee", "index.html"),
  path.join("cities", "wheelock", "index.html"),
  path.join("cities", "wixon-valley", "index.html"),
  path.join("cities", "jewett", "index.html"),
  path.join("cities", "north-zulch", "index.html"),
  path.join("cities", "marquez", "index.html"),
  path.join("cities", "leona", "index.html"),
  path.join("guides", "10-vs-15-vs-20-yard-dumpsters", "index.html"),
  largeSizes,
  week,
  weekend,
  included,
  versus,
  materials,
  tons,
  projectSize,
  placement,
  trailer,
  path.join("guides", "same-day-or-next-day-dumpster-delivery", "index.html"),
  path.join("guides", "how-long-is-the-dumpster", "index.html"),
  path.join("guides", "cheapest-dumpster-by-size-brazos-valley", "index.html"),
  path.join("guides", "rocking-h-32-or-73-per-ton", "index.html"),
  path.join("guides", "extra-fees-tires-freon-swaps-and-travel", "index.html"),
  path.join("guides", "10-day-dumpster-prices", "index.html"),
  path.join("guides", "price-per-day-published-dumpster-rental", "index.html"),
  path.join("guides", "call-for-quote-dumpster-companies-what-to-ask", "index.html"),
  about,
];

const problems = [];
for (const rel of required) {
  const html = must(rel);
  if (!html.includes(`${normalized}/`)) {
    problems.push(`${rel} is missing the base path ${normalized}/`);
  }
  if (html.includes("\u2014") || html.includes("\u2013")) {
    problems.push(`${rel} contains a dash that is not a hyphen`);
  }
  if (rel === weekend) {
    if (!html.includes("Dec 7, 2026") || !html.includes('datetime="2027-01-01"')) {
      problems.push(`${rel} is missing the Jan 1 checked date`);
    }
    if (!html.includes("Dec 6, 2026") || !html.includes('datetime="2027-01-01"')) {
      problems.push(`${rel} is missing the Jan 1 checked date`);
    }
    continue;
  }
  if (rel === week) {
    if (!html.includes("Jan 1, 2027") || !html.includes('datetime="2027-01-01"')) {
      problems.push(`${rel} is missing the Jan 1 checked date`);
    }
    continue;
  }
  if (rel === tons || rel === projectSize || rel === placement) {
    continue;
  }
  if (rel === versus) {
    for (const phrase of [
      "Published dumpster prices and junk removal prices",
      "Which one fits you",
      "$300 plus tax",
      "$380",
      "$420",
      "$650",
      "$325",
      "$385",
      "$60 per ton",
      "$125",
      "$20 to $30",
      "$150",
      "About $900",
      "$40 to $60",
      "ME3 Junk Solutions",
      "979 Junk Removal",
      "Call for quote",
      'datetime="2026-12-01"',
      'datetime="2026-11-30"',
    ]) {
      if (!html.includes(phrase)) problems.push(`Dumpster vs junk removal page is missing ${phrase}`);
    }
    if (!html.includes(`${normalized}/guides/dumpster-vs-junk-removal/`)) {
      problems.push("Dumpster vs junk removal page is missing its own nav link");
    }
    continue;
  }
  const dated = [
    ["Nov 19, 2026", "2026-11-19"],
    ["Nov 22, 2026", "2026-11-22"],
    ["Nov 23, 2026", "2026-11-23"],
    ["Nov 24, 2026", "2026-11-24"],
    ["Nov 25, 2026", "2026-11-25"],
    ["Nov 26, 2026", "2026-11-26"],
    ["Nov 28, 2026", "2026-11-28"],
    ["Nov 29, 2026", "2026-11-29"],
    ["Nov 30, 2026", "2026-11-30"],
    ["Dec 1, 2026", "2026-12-01"],
    ["Dec 2, 2026", "2026-12-02"],
    ["Dec 3, 2026", "2026-12-03"],
    ["Dec 4, 2026", "2026-12-04"],
    ["Dec 5, 2026", "2026-12-05"],
    ["Dec 6, 2026", "2026-12-06"],
    ["Dec 7, 2026", "2026-12-07"],
    ["Dec 8, 2026", "2026-12-08"],
    ["Dec 9, 2026", "2026-12-09"],
    ["Dec 10, 2026", "2026-12-10"],
    ["Dec 11, 2026", "2026-12-11"],
    ["Dec 12, 2026", "2026-12-12"],
    ["Dec 13, 2026", "2026-12-13"],
    ["Dec 14, 2026", "2026-12-14"],
    ["Dec 15, 2026", "2026-12-15"],
    ["Dec 16, 2026", "2026-12-16"],
    ["Dec 17, 2026", "2026-12-17"],
    ["Dec 18, 2026", "2026-12-18"],
    ["Dec 19, 2026", "2026-12-19"],
    ["Dec 20, 2026", "2026-12-20"],
    ["Dec 21, 2026", "2026-12-21"],
    ["Dec 22, 2026", "2026-12-22"],
    ["Dec 23, 2026", "2026-12-23"],
    ["Dec 24, 2026", "2026-12-24"],
    ["Dec 25, 2026", "2026-12-25"],
    ["Dec 26, 2026", "2026-12-26"],
    ["Dec 27, 2026", "2026-12-27"],
    ["Dec 28, 2026", "2026-12-28"],
    ["Dec 29, 2026", "2026-12-29"],
    ["Dec 30, 2026", "2026-12-30"],
    ["Dec 31, 2026", "2026-12-31"],
    ["Jan 1, 2027", "2027-01-01"],
    ["Jan 2, 2027", "2027-01-02"],
  ].some(([label, iso]) => html.includes(label) && html.includes(`datetime="${iso}"`));
  if (rel !== about && !dated) {
    problems.push(`${rel} is missing a checked date`);
  }
}

const home = must("index.html");
for (const phrase of ["$300 plus tax", "$420", "$425", "Call for quote", "Not listed", "Dumpster rental prices, checked.", "1-3 day weekend dumpster prices", "tons, delivery, overage, extra days"]) {
  if (!home.includes(phrase)) problems.push(`Home is missing ${phrase}`);
}
if (home.includes("5stardumps") || home.includes("Aggregate Underground")) {
  problems.push("Home lists an excluded company");
}

const aboutHtml = must(about);
if (!aboutHtml.includes("5stardumps.com")) problems.push("About does not record the unloaded 5 Star site");
if (!aboutHtml.includes("no email address")) problems.push("About invented or dropped the contact note");

const sizes = must(path.join("guides", "10-vs-15-vs-20-yard-dumpsters", "index.html"));
if (!sizes.includes("Exact yard size not stated") && !sizes.includes("does not state an exact yard size")) {
  problems.push("Size page does not say Aggieland's yard size is not exact");
}
if (!sizes.includes("does not name which number is length")) {
  problems.push("Size page is missing the published 10-yard dimensions");
}

const weekHtml = must(week);
if (!weekHtml.includes("$42 per ton") || !weekHtml.includes("$45 per ton")) {
  problems.push("7-day page does not show both Waste Falcon ton rates");
}
if (!weekHtml.includes("$540") || !weekHtml.includes("$509")) {
  problems.push("7-day page is missing the published-rate arithmetic");
}

const shortRental = must(weekend);
for (const phrase of ["$300 plus tax", "$350 plus tax", "$400 plus tax", "$380", "$60 per ton", "does not list the days", "not exact"]) {
  if (!shortRental.includes(phrase)) problems.push(`1-3 day page is missing ${phrase}`);
}
if (!shortRental.includes(`${normalized}/guides/1-3-day-weekend-dumpster-prices/`)) {
  problems.push("1-3 day page is missing its own nav link");
}

const includedHtml = must(included);
for (const phrase of [
  "2 tons included",
  "$50 per ton",
  "Included within 20 miles of 77845",
  "$60 per ton",
  "0 included",
  "$42 per ton",
  "$8 a day after day 10",
  "4 tons limit",
  "7 days, typical",
  "Not listed",
  'datetime="2026-12-30"',
]) {
  if (!includedHtml.includes(phrase)) problems.push(`What's included page is missing ${phrase}`);
}
if (includedHtml.includes('datetime="2026-12-14"')) {
  problems.push("What's included page still shows the Dec 14 checked date");
}
if (!includedHtml.includes(`${normalized}/guides/whats-included-dumpster-rental/`)) {
  problems.push("What's included page is missing its own nav link");
}

const materialsHtml = must(materials);
for (const phrase of [
  "Allowed, banned, and extra item fees",
  "That is general guidance",
  "Not published",
  "Extra fees apply if tires, Freon units, or chemicals",
  "$10 each",
  "$25 each",
  "brush or hazardous waste",
  "chemicals and asbestos",
  "Oil, asbestos, gasoline, tires",
  "appliances with Freon removed",
  "BVR Waste and Recycling",
  "asbestos, batteries, and flammable liquids",
  'datetime="2027-01-01"',
  'datetime="2026-12-30"',
]) {
  if (!materialsHtml.includes(phrase)) problems.push(`What can go in page is missing ${phrase}`);
}
if (materialsHtml.includes('datetime="2026-12-14"')) {
  problems.push("What can go in page still shows the Dec 14 checked date");
}
if (!materialsHtml.includes(`${normalized}/guides/what-can-you-put-in-a-dumpster/`)) {
  problems.push("What can go in page is missing its own nav link");
}

for (const id of ["bcs-junk-removal"]) {
  const html = must(path.join("companies", id, "index.html"));
  if (!html.includes('datetime="2026-12-31"')) {
    problems.push(`${id} is missing the Dec 31 checked date`);
  }
  if (html.includes('datetime="2026-12-28"')) {
    problems.push(`${id} still shows the Dec 28 dumpster checked date`);
  }
  if (html.includes('datetime="2026-12-25"')) {
    problems.push(`${id} still shows the Dec 25 dumpster checked date`);
  }
  if (html.includes('datetime="2026-12-22"')) {
    problems.push(`${id} still shows the Dec 22 dumpster checked date`);
  }
  if (html.includes('datetime="2026-12-19"')) {
    problems.push(`${id} still shows the Dec 19 dumpster checked date`);
  }
  if (html.includes('datetime="2026-12-16"')) {
    problems.push(`${id} still shows the Dec 16 dumpster checked date`);
  }
  if (html.includes('datetime="2026-12-13"')) {
    problems.push(`${id} still shows the Dec 13 checked date`);
  }
  if (html.includes('datetime="2026-12-10"')) {
    problems.push(`${id} still shows the Dec 10 checked date`);
  }
  if (html.includes('datetime="2026-12-07"')) {
    problems.push(`${id} still shows the Dec 7 checked date`);
  }
  if (html.includes("2026-11-29") || html.includes("2026-11-26") || html.includes("2026-11-20")) {
    problems.push(`${id} still shows an old checked date`);
  }
}
{
  const html = must(path.join("companies", "waste-falcon", "index.html"));
  if (!html.includes('datetime="2027-01-01"')) {
    problems.push("waste-falcon is missing the Jan 1 checked date");
  }
  if (html.includes('datetime="2026-12-28"')) {
    problems.push("waste-falcon still shows the Dec 28 checked date");
  }
  if (html.includes('datetime="2026-12-24"')) {
    problems.push("waste-falcon still shows the Dec 24 checked date");
  }
  if (html.includes('datetime="2026-12-20"')) {
    problems.push("waste-falcon still shows the Dec 20 checked date");
  }
  if (html.includes('datetime="2026-12-16"')) {
    problems.push("waste-falcon still shows the Dec 16 checked date");
  }
  if (html.includes('datetime="2026-12-12"')) {
    problems.push("waste-falcon still shows the Dec 12 checked date");
  }
  if (html.includes('datetime="2026-12-08"')) {
    problems.push("waste-falcon still shows the Dec 8 checked date");
  }
  if (html.includes('datetime="2026-12-04"')) {
    problems.push("waste-falcon still shows the Dec 4 checked date");
  }
  if (html.includes("2026-11-30")) {
    problems.push("waste-falcon still shows the Nov 30 checked date");
  }
  if (html.includes("2026-11-26") || html.includes("2026-11-20")) {
    problems.push("waste-falcon still shows an old checked date");
  }
}

{
  const html = must(path.join("companies", "aggieland-dumpster-rentals", "index.html"));
  if (!html.includes('datetime="2027-01-02"')) {
    problems.push("aggieland-dumpster-rentals is missing the Jan 2 checked date");
  }
  if (html.includes('datetime="2026-12-30"')) {
    problems.push("aggieland-dumpster-rentals still shows the Dec 30 checked date");
  }
  if (html.includes('datetime="2026-12-27"')) {
    problems.push("aggieland-dumpster-rentals still shows the Dec 27 checked date");
  }
  if (html.includes('datetime="2026-12-24"')) {
    problems.push("aggieland-dumpster-rentals still shows the Dec 24 checked date");
  }
  if (html.includes('datetime="2026-12-21"')) {
    problems.push("aggieland-dumpster-rentals still shows the Dec 21 checked date");
  }
  if (html.includes('datetime="2026-12-18"')) {
    problems.push("aggieland-dumpster-rentals still shows the Dec 18 checked date");
  }
  if (html.includes('datetime="2026-12-15"')) {
    problems.push("aggieland-dumpster-rentals still shows the Dec 15 checked date");
  }
  if (html.includes('datetime="2026-12-12"')) {
    problems.push("aggieland-dumpster-rentals still shows the Dec 12 checked date");
  }
  if (html.includes('datetime="2026-12-09"')) {
    problems.push("aggieland-dumpster-rentals still shows the Dec 9 checked date");
  }
  if (html.includes('datetime="2026-12-06"')) {
    problems.push("aggieland-dumpster-rentals still shows the Dec 6 checked date");
  }
  if (html.includes('datetime="2026-12-03"')) {
    problems.push("aggieland-dumpster-rentals still shows the Dec 3 checked date");
  }
}
for (const id of ["texas-commercial-waste"]) {
  const html = must(path.join("companies", id, "index.html"));
  if (!html.includes('datetime="2026-12-30"')) {
    problems.push(`${id} is missing the Dec 30 checked date`);
  }
  if (html.includes('datetime="2026-12-26"')) {
    problems.push(`${id} still shows the Dec 26 checked date`);
  }
  if (html.includes('datetime="2026-12-22"')) {
    problems.push(`${id} still shows the Dec 22 checked date`);
  }
  if (html.includes('datetime="2026-12-18"')) {
    problems.push(`${id} still shows the Dec 18 checked date`);
  }
  if (html.includes('datetime="2026-12-14"')) {
    problems.push(`${id} still shows the Dec 14 checked date`);
  }
  if (html.includes('datetime="2026-12-10"')) {
    problems.push(`${id} still shows the Dec 10 checked date`);
  }
  if (html.includes('datetime="2026-12-06"')) {
    problems.push(`${id} still shows the Dec 6 checked date`);
  }
  if (html.includes('datetime="2026-12-02"')) {
    problems.push(`${id} still shows the Dec 2 checked date`);
  }
  if (html.includes("2026-11-25") || html.includes("2026-11-22") || html.includes("2026-11-19")) {
    problems.push(`${id} still shows an old checked date`);
  }
  if (!html.includes("Call for quote")) {
    problems.push(`${id} no longer shows Call for quote`);
  }
}
const tcwPage = must(path.join("companies", "texas-commercial-waste", "index.html"));
for (const phrase of ["20 cubic yard", "30 cubic yard", "40 cubic yard"]) {
  if (!tcwPage.includes(phrase)) problems.push(`Texas Commercial Waste page is missing ${phrase}`);
}
{
  const id = "texas-disposal-systems";
  const html = must(path.join("companies", id, "index.html"));
  if (!html.includes('datetime="2027-01-01"')) {
    problems.push(`${id} is missing the Jan 1 checked date`);
  }
  if (html.includes('datetime="2026-12-28"')) {
    problems.push(`${id} still shows the Dec 28 checked date`);
  }
  if (html.includes('datetime="2026-12-24"')) {
    problems.push(`${id} still shows the Dec 24 checked date`);
  }
  if (html.includes('datetime="2026-12-20"')) {
    problems.push(`${id} still shows the Dec 20 checked date`);
  }
  if (html.includes('datetime="2026-12-16"')) {
    problems.push(`${id} still shows the Dec 16 checked date`);
  }
  if (html.includes('datetime="2026-12-12"')) {
    problems.push(`${id} still shows the Dec 12 checked date`);
  }
  if (html.includes('datetime="2026-12-08"')) {
    problems.push(`${id} still shows the Dec 8 checked date`);
  }
  if (html.includes('datetime="2026-12-04"')) {
    problems.push(`${id} still shows the Dec 4 checked date`);
  }
  if (html.includes("2026-11-29")) {
    problems.push(`${id} still shows the Nov 29 checked date`);
  }
  if (html.includes("2026-11-25")) {
    problems.push(`${id} still shows the Nov 25 checked date`);
  }
  if (html.includes("2026-11-22") || html.includes("2026-11-19")) {
    problems.push(`${id} still shows an old checked date`);
  }
  if (!html.includes("Call for quote")) {
    problems.push(`${id} no longer shows Call for quote`);
  }
}
const bvrPage = must(path.join("companies", "bvr-waste-and-recycling", "index.html"));
for (const phrase of ["14 yard", "6 pickup loads", "8 pickup loads", "14 pickup loads", "16 pickup loads", 'datetime="2026-12-31"', "Call for quote"]) {
  if (!bvrPage.includes(phrase)) problems.push(`BVR page is missing ${phrase}`);
}
if (bvrPage.includes('datetime="2026-12-27"')) {
  problems.push("bvr-waste-and-recycling still shows the Dec 27 checked date");
}
if (bvrPage.includes('datetime="2026-12-23"')) {
  problems.push("bvr-waste-and-recycling still shows the Dec 23 checked date");
}
if (bvrPage.includes('datetime="2026-12-20"')) {
  problems.push("bvr-waste-and-recycling still shows the Dec 20 checked date");
}
if (bvrPage.includes('datetime="2026-12-17"')) {
  problems.push("bvr-waste-and-recycling still shows the Dec 17 checked date");
}
if (bvrPage.includes('datetime="2026-12-14"')) {
  problems.push("bvr-waste-and-recycling still shows the Dec 14 checked date");
}
if (bvrPage.includes('datetime="2026-12-10"') || bvrPage.includes('datetime="2026-12-06"')) {
  problems.push("bvr-waste-and-recycling still shows an older checked date");
}
const tdsPage = must(path.join("companies", "texas-disposal-systems", "index.html"));
if (!tdsPage.includes("22L x 8W x 3.5H") || !tdsPage.includes("Unit not stated")) {
  problems.push("Texas Disposal Systems page is missing the published dimensions");
}
if (!tdsPage.includes("roof tear-offs")) {
  problems.push("Texas Disposal Systems page is missing the published roof use");
}
if (/\bft\b|feet|foot/i.test(tdsPage.match(/22L x 8W x 3\.5H[\s\S]{0,80}/)?.[0] || "")) {
  problems.push("Texas Disposal Systems dimensions were given a unit the page did not name");
}

for (const id of ["bin-there-dump-that-aggieland"]) {
  const html = must(path.join("companies", id, "index.html"));
  if (!html.includes('datetime="2026-12-31"')) {
    problems.push(`${id} is missing the Dec 31 checked date`);
  }
  if (html.includes('datetime="2026-12-27"')) {
    problems.push(`${id} still shows the Dec 27 checked date`);
  }
  if (html.includes('datetime="2026-12-23"')) {
    problems.push(`${id} still shows the Dec 23 checked date`);
  }
  if (html.includes('datetime="2026-12-19"')) {
    problems.push(`${id} still shows the Dec 19 checked date`);
  }
  if (html.includes('datetime="2026-12-15"')) {
    problems.push(`${id} still shows the Dec 15 checked date`);
  }
  if (html.includes('datetime="2026-12-11"')) {
    problems.push(`${id} still shows the Dec 11 checked date`);
  }
  if (html.includes('datetime="2026-12-08"')) {
    problems.push(`${id} still shows the Dec 8 checked date`);
  }
  if (html.includes('datetime="2026-12-05"')) {
    problems.push(`${id} still shows the Dec 5 checked date`);
  }
  if (html.includes("2026-12-02")) {
    problems.push(`${id} still shows the Dec 2 checked date`);
  }
  if (html.includes("2026-11-24") || html.includes("2026-11-21") || html.includes("2026-11-19")) {
    problems.push(`${id} still shows an old checked date`);
  }
  if (!html.includes("Call for quote")) {
    problems.push(`${id} no longer shows Call for quote`);
  }
}
{
  const id = "cti-response";
  const html = must(path.join("companies", id, "index.html"));
  if (!html.includes('datetime="2027-01-01"')) {
    problems.push(`${id} is missing the Jan 1 checked date`);
  }
  if (html.includes('datetime="2026-12-29"')) {
    problems.push(`${id} still shows the Dec 29 checked date`);
  }
  if (html.includes('datetime="2026-12-25"')) {
    problems.push(`${id} still shows the Dec 25 checked date`);
  }
  if (html.includes('datetime="2026-12-21"')) {
    problems.push(`${id} still shows the Dec 21 checked date`);
  }
  if (html.includes('datetime="2026-12-17"')) {
    problems.push(`${id} still shows the Dec 17 checked date`);
  }
  if (html.includes('datetime="2026-12-13"')) {
    problems.push(`${id} still shows the Dec 13 checked date`);
  }
  if (html.includes('datetime="2026-12-09"')) {
    problems.push(`${id} still shows the Dec 9 checked date`);
  }
  if (html.includes('datetime="2026-12-05"')) {
    problems.push(`${id} still shows the Dec 5 checked date`);
  }
  if (html.includes("2026-12-01")) {
    problems.push(`${id} still shows the Dec 1 checked date`);
  }
  if (html.includes("2026-11-27")) {
    problems.push(`${id} still shows the Nov 27 checked date`);
  }
  if (html.includes("2026-11-24") || html.includes("2026-11-21") || html.includes("2026-11-19")) {
    problems.push(`${id} still shows an old checked date`);
  }
  if (!html.includes("Call for quote")) {
    problems.push(`${id} no longer shows Call for quote`);
  }
}
for (const id of ["pronto-services"]) {
  const html = must(path.join("companies", id, "index.html"));
  if (!html.includes('datetime="2027-01-02"')) {
    problems.push(`${id} is missing the Jan 2 checked date`);
  }
  if (html.includes('datetime="2026-12-29"')) {
    problems.push(`${id} still shows the Dec 29 checked date`);
  }
  if (html.includes('datetime="2026-12-25"')) {
    problems.push(`${id} still shows the Dec 25 checked date`);
  }
  if (html.includes('datetime="2026-12-21"')) {
    problems.push(`${id} still shows the Dec 21 checked date`);
  }
  if (html.includes('datetime="2026-12-17"')) {
    problems.push(`${id} still shows the Dec 17 checked date`);
  }
  if (html.includes('datetime="2026-12-13"')) {
    problems.push(`${id} still shows the Dec 13 checked date`);
  }
  if (html.includes('datetime="2026-12-09"')) {
    problems.push(`${id} still shows the Dec 9 checked date`);
  }
  if (html.includes('datetime="2026-12-05"')) {
    problems.push(`${id} still shows the Dec 5 checked date`);
  }
  if (html.includes("2026-12-01")) {
    problems.push(`${id} still shows the Dec 1 checked date`);
  }
  if (html.includes("2026-11-27")) {
    problems.push(`${id} still shows the Nov 27 checked date`);
  }
  if (html.includes("2026-11-24") || html.includes("2026-11-21") || html.includes("2026-11-19")) {
    problems.push(`${id} still shows an old checked date`);
  }
  if (!html.includes("Call for quote")) {
    problems.push(`${id} no longer shows Call for quote`);
  }
}
const bcsPage = must(path.join("companies", "bcs-junk-removal", "index.html"));
if (!bcsPage.includes("Dec 31, 2026")) {
  problems.push("BCS junk removal summary is missing Dec 31, 2026");
}
if (bcsPage.includes("Dec 28, 2026")) {
  problems.push("BCS junk removal summary still says Dec 28, 2026");
}
if (bcsPage.includes("Dec 16, 2026")) {
  problems.push("BCS junk removal summary still says Dec 16, 2026");
}
if (bcsPage.includes("Dec 13, 2026")) {
  problems.push("BCS junk removal summary still says Dec 13, 2026");
}
if (bcsPage.includes("Dec 10, 2026")) {
  problems.push("BCS junk removal summary still says Dec 10, 2026");
}
if (bcsPage.includes("Nov 27, 2026")) {
  problems.push("BCS junk removal summary still says Nov 27, 2026");
}
if (bcsPage.includes("Nov 23, 2026") || bcsPage.includes('datetime="2026-11-23"')) {
  problems.push("BCS junk removal summary still says Nov 23, 2026");
}
const binPage = must(path.join("companies", "bin-there-dump-that-aggieland", "index.html"));
for (const phrase of [
  "10 ft long, 5.5 ft wide, 2 ft high",
  "11 ft long, 8 ft wide, 4.5 ft high",
  "346-742-1020",
  "346-590-7202",
  "41900 N. MIll Drive",
]) {
  if (!binPage.includes(phrase)) problems.push(`Bin There Dump That page is missing ${phrase}`);
}
if (binPage.includes("979-205-7587") || binPage.includes("3608 E. 29th")) {
  problems.push("Bin There Dump That page still shows the old phone or Bryan suite address");
}

const rocking = must(path.join("companies", "rocking-h-dumpsters", "index.html"));
for (const phrase of [
  "$295",
  "$395",
  "$495",
  "$595",
  "$32 or $73",
  "$5 per day to extend rental",
  "Fuel surcharge",
  "979-398-2755",
  'datetime="2026-12-30"',
]) {
  if (!rocking.includes(phrase)) problems.push(`Rocking H page is missing ${phrase}`);
}
if (rocking.includes('datetime="2026-12-26"')) {
  problems.push("rocking-h-dumpsters still shows the Dec 26 checked date");
}
if (rocking.includes('datetime="2026-12-23"')) {
  problems.push("rocking-h-dumpsters still shows the Dec 23 checked date");
}
if (rocking.includes('datetime="2026-12-19"')) {
  problems.push("rocking-h-dumpsters still shows the Dec 19 checked date");
}
if (rocking.includes("2026-11-30")) {
  problems.push("rocking-h-dumpsters still shows the Nov 30 checked date");
}
if (rocking.includes("2026-11-26")) {
  problems.push("rocking-h-dumpsters still shows the Nov 26 checked date");
}
if (rocking.includes('datetime="2026-12-15"')) {
  problems.push("rocking-h-dumpsters still shows the Dec 15 checked date");
}
if (rocking.includes('datetime="2026-12-07"')) {
  problems.push("rocking-h-dumpsters still shows the Dec 7 checked date");
}
if (rocking.includes('datetime="2026-12-04"')) {
  problems.push("rocking-h-dumpsters still shows the Dec 4 checked date");
}
const only1 = must(path.join("companies", "only-1-rentals", "index.html"));
for (const phrase of ["Call for quote", "4 tons included", "14 days", "936-825-2444", 'datetime="2027-01-02"']) {
  if (!only1.includes(phrase)) problems.push(`Only 1 Rentals page is missing ${phrase}`);
}
if (only1.includes('datetime="2026-12-29"')) {
  problems.push("only-1-rentals still shows the Dec 29 checked date");
}
if (only1.includes('datetime="2026-12-26"')) {
  problems.push("only-1-rentals still shows the Dec 26 checked date");
}
if (only1.includes('datetime="2026-12-22"')) {
  problems.push("only-1-rentals still shows the Dec 22 checked date");
}
if (only1.includes('datetime="2026-12-18"')) {
  problems.push("only-1-rentals still shows the Dec 18 checked date");
}
if (only1.includes('datetime="2026-12-14"')) {
  problems.push("only-1-rentals still shows the Dec 14 checked date");
}
if (only1.includes('datetime="2026-12-11"')) {
  problems.push("only-1-rentals still shows the Dec 11 checked date");
}
if (only1.includes('datetime="2026-12-07"')) {
  problems.push("only-1-rentals still shows the Dec 7 checked date");
}
if (only1.includes('datetime="2026-12-03"')) {
  problems.push("only-1-rentals still shows the Dec 3 checked date");
}
for (const city of ["bryan", "college-station"]) {
  const html = must(path.join("cities", city, "index.html"));
  if (!html.includes("Rocking H Dumpsters")) {
    problems.push(`${city} page is missing Rocking H Dumpsters`);
  }
  if (!html.includes("$295") || !html.includes("$595")) {
    problems.push(`${city} page is missing a Rocking H price`);
  }
}

const tonsHtml = must(tons);
for (const phrase of [
  "$300 plus tax",
  "$350 plus tax",
  "$467",
  "$509",
  "$559",
  "$540",
  "$500",
  "$45 per ton",
  "does not guess",
  "Included tons are not listed",
  "8,000 lbs",
  'datetime="2027-01-01"',
]) {
  if (!tonsHtml.includes(phrase)) problems.push(`Ton fee page is missing ${phrase}`);
}
if (!tonsHtml.includes(`${normalized}/guides/what-extra-tons-cost/`)) {
  problems.push("Ton fee page is missing its own nav link");
}

const sitemapNames = (await readdir(dist)).filter((name) => name.startsWith("sitemap") && name.endsWith(".xml"));
let sitemap = "";
for (const name of sitemapNames) sitemap += await readFile(path.join(dist, name), "utf8");
if (!sitemap.includes("dumpster-price-check")) problems.push("Sitemap is missing the project path");
if (!sitemap.includes("/guides/1-3-day-weekend-dumpster-prices/")) {
  problems.push("Sitemap is missing the 1-3 day guide");
}
if (!sitemap.includes("/guides/whats-included-dumpster-rental/")) {
  problems.push("Sitemap is missing the what's included guide");
}
if (!sitemap.includes("/guides/dumpster-vs-junk-removal/")) {
  problems.push("Sitemap is missing the dumpster vs junk removal guide");
}
if (!sitemap.includes("/guides/what-can-you-put-in-a-dumpster/")) {
  problems.push("Sitemap is missing the what can go in guide");
}
if (!sitemap.includes("/guides/what-extra-tons-cost/")) {
  problems.push("Sitemap is missing the ton fee guide");
}
if (!sitemap.includes("/guides/what-size-dumpster-for-a-roof-remodel-or-cleanout/")) {
  problems.push("Sitemap is missing the project size guide");
}
if (!sitemap.includes("/guides/where-to-put-a-dumpster-college-station-bryan/")) {
  problems.push("Sitemap is missing the placement guide");
}
if (!sitemap.includes("/guides/30-vs-40-yard-dumpsters/")) {
  problems.push("Sitemap is missing the 30 vs 40 yard guide");
}
if (!sitemap.includes("/guides/what-an-extra-day-costs/")) {
  problems.push("Sitemap is missing the extra day guide");
}
if (!sitemap.includes("/guides/price-per-yard-which-dumpster-size-is-the-best-deal/")) {
  problems.push("Sitemap is missing the price per yard guide");
}
if (!sitemap.includes("/guides/dump-trailer-vs-roll-off-dumpster/")) {
  problems.push("Sitemap is missing the dump trailer vs roll-off guide");
}
if (!sitemap.includes("/guides/same-day-or-next-day-dumpster-delivery/")) {
  problems.push("Sitemap is missing the same-day or next-day guide");
}
if (!sitemap.includes("/guides/how-long-is-the-dumpster/")) {
  problems.push("Sitemap is missing the box length guide");
}
if (!sitemap.includes("/guides/cheapest-dumpster-by-size-brazos-valley/")) {
  problems.push("Sitemap is missing the cheapest-by-size guide");
}
if (!sitemap.includes("/guides/rocking-h-32-or-73-per-ton/")) {
  problems.push("Sitemap is missing the two ton rates guide");
}
if (!sitemap.includes("/guides/extra-fees-tires-freon-swaps-and-travel/")) {
  problems.push("Sitemap is missing the extra fees guide");
}
if (!sitemap.includes("/guides/10-day-dumpster-prices/")) {
  problems.push("Sitemap is missing the 10-day guide");
}
if (!sitemap.includes("/guides/price-per-day-published-dumpster-rental/")) {
  problems.push("Sitemap is missing the price per day guide");
}
if (!sitemap.includes("/guides/call-for-quote-dumpster-companies-what-to-ask/")) {
  problems.push("Sitemap is missing the call for quote guide");
}
if (!sitemap.includes("/cities/iola/")) {
  problems.push("Sitemap is missing the Iola city page");
}
if (!sitemap.includes("/cities/navasota/")) {
  problems.push("Sitemap is missing the Navasota city page");
}
if (!sitemap.includes("/cities/caldwell/")) {
  problems.push("Sitemap is missing the Caldwell city page");
}
if (!sitemap.includes("/cities/brenham/")) {
  problems.push("Sitemap is missing the Brenham city page");
}
if (!sitemap.includes("/cities/hearne/")) {
  problems.push("Sitemap is missing the Hearne city page");
}
if (!sitemap.includes("/cities/madisonville/")) {
  problems.push("Sitemap is missing the Madisonville city page");
}
if (!sitemap.includes("/cities/somerville/")) {
  problems.push("Sitemap is missing the Somerville city page");
}
if (!sitemap.includes("/cities/franklin/")) {
  problems.push("Sitemap is missing the Franklin city page");
}
if (!sitemap.includes("/cities/calvert/")) {
  problems.push("Sitemap is missing the Calvert city page");
}
if (!sitemap.includes("/cities/bremond/")) {
  problems.push("Sitemap is missing the Bremond city page");
}
if (!sitemap.includes("/cities/kurten/")) {
  problems.push("Sitemap is missing the Kurten city page");
}
if (!sitemap.includes("/cities/centerville/")) {
  problems.push("Sitemap is missing the Centerville city page");
}
if (!sitemap.includes("/cities/bedias/")) {
  problems.push("Sitemap is missing the Bedias city page");
}
if (!sitemap.includes("/cities/buffalo/")) {
  problems.push("Sitemap is missing the Buffalo city page");
}
if (!sitemap.includes("/cities/normangee/")) {
  problems.push("Sitemap is missing the Normangee city page");
}
if (!sitemap.includes("/cities/wheelock/")) {
  problems.push("Sitemap is missing the Wheelock city page");
}
if (!sitemap.includes("/cities/wixon-valley/")) {
  problems.push("Sitemap is missing the Wixon Valley city page");
}
if (!sitemap.includes("/cities/jewett/")) {
  problems.push("Sitemap is missing the Jewett city page");
}
if (!sitemap.includes("/cities/north-zulch/")) {
  problems.push("Sitemap is missing the North Zulch city page");
}
if (!sitemap.includes("/cities/marquez/")) {
  problems.push("Sitemap is missing the Marquez city page");
}
if (!sitemap.includes("/cities/leona/")) {
  problems.push("Sitemap is missing the Leona city page");
}
const iolaHtml = must(path.join("cities", "iola", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Iola",
  "$295",
  "$380",
  "$420",
  "$595",
  "Call for quote",
  "BVR Waste and Recycling",
  "Texas Commercial Waste",
  "Dec 23, 2026",
  "Dec 30, 2026",
]) {
  if (!iolaHtml.includes(phrase)) problems.push(`Iola page is missing ${phrase}`);
}
if (iolaHtml.includes("\u2014") || iolaHtml.includes("\u2013")) {
  problems.push("Iola page contains a dash that is not a hyphen");
}
const navasotaHtml = must(path.join("cities", "navasota", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Navasota",
  "$380",
  "$420",
  "$60 per ton",
  "Call for quote",
  "Only 1 Rentals",
  "4 tons included",
  "14 days",
  "select areas",
  "Jan 1, 2027",
  "Jan 2, 2027",
  "Dec 30, 2026",
  "BVR Waste and Recycling",
]) {
  if (!navasotaHtml.includes(phrase)) problems.push(`Navasota page is missing ${phrase}`);
}
if (navasotaHtml.includes("\u2014") || navasotaHtml.includes("\u2013")) {
  problems.push("Navasota page contains a dash that is not a hyphen");
}
if (navasotaHtml.includes("Aggieland Dumpster Rentals</a>") || navasotaHtml.includes("Rocking H Dumpsters</a>")) {
  problems.push("Navasota page lists a company that does not name the city");
}
const caldwellHtml = must(path.join("cities", "caldwell", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Caldwell",
  "$380",
  "$420",
  "$60 per ton",
  "Call for quote",
  "select areas",
  "Jan 1, 2027",
  "Dec 30, 2026",
  "Dec 31, 2026",
  "Texas Commercial Waste",
  "CTI Response",
]) {
  if (!caldwellHtml.includes(phrase)) problems.push(`Caldwell page is missing ${phrase}`);
}
if (caldwellHtml.includes("\u2014") || caldwellHtml.includes("\u2013")) {
  problems.push("Caldwell page contains a dash that is not a hyphen");
}
if (
  caldwellHtml.includes("Aggieland Dumpster Rentals</a>") ||
  caldwellHtml.includes("Rocking H Dumpsters</a>") ||
  caldwellHtml.includes("Waste Falcon</a>") ||
  caldwellHtml.includes("BVR Waste and Recycling</a>") ||
  caldwellHtml.includes("Only 1 Rentals</a>")
) {
  problems.push("Caldwell page lists a company that does not name the city");
}

const brenhamHtml = must(path.join("cities", "brenham", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Brenham",
  "$380",
  "$420",
  "$60 per ton",
  "Call for quote",
  "Jan 1, 2027",
  "Dec 19, 2026",
  "Dec 22, 2026",
  "Dec 30, 2026",
  "Dec 20, 2026",
  "BCS Junk Removal",
  "CTI Response",
  "BVR Waste and Recycling",
  "Texas Commercial Waste",
  "Bin There Dump That Aggieland",
]) {
  if (!brenhamHtml.includes(phrase)) problems.push(`Brenham page is missing ${phrase}`);
}
if (brenhamHtml.includes("\u2014") || brenhamHtml.includes("\u2013")) {
  problems.push("Brenham page contains a dash that is not a hyphen");
}
if (
  brenhamHtml.includes("Aggieland Dumpster Rentals</a>") ||
  brenhamHtml.includes("Rocking H Dumpsters</a>") ||
  brenhamHtml.includes("Waste Falcon</a>") ||
  brenhamHtml.includes("Pronto Services</a>") ||
  brenhamHtml.includes("Only 1 Rentals</a>")
) {
  problems.push("Brenham page lists a company that does not name the city");
}

const hearneHtml = must(path.join("cities", "hearne", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Hearne",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 14, 2026",
  "Dec 19, 2026",
  "Dec 25, 2026",
  "Dec 26, 2026",
  "Rocking H Dumpsters",
  "CTI Response",
  "Texas Commercial Waste",
]) {
  if (!hearneHtml.includes(phrase)) problems.push(`Hearne page is missing ${phrase}`);
}
if (hearneHtml.includes("\u2014") || hearneHtml.includes("\u2013")) {
  problems.push("Hearne page contains a dash that is not a hyphen");
}
if (
  hearneHtml.includes("Aggieland Dumpster Rentals</a>") ||
  hearneHtml.includes("BCS Junk Removal</a>") ||
  hearneHtml.includes("Waste Falcon</a>") ||
  hearneHtml.includes("BVR Waste and Recycling</a>") ||
  hearneHtml.includes("Pronto Services</a>") ||
  hearneHtml.includes("Only 1 Rentals</a>") ||
  hearneHtml.includes("Bin There Dump That Aggieland</a>")
) {
  problems.push("Hearne page lists a company that does not name the city");
}

const madisonvilleHtml = must(path.join("cities", "madisonville", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Madisonville",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 19, 2026",
  "Dec 22, 2026",
  "Dec 25, 2026",
  "Dec 26, 2026",
  "Rocking H Dumpsters",
  "CTI Response",
  "Texas Commercial Waste",
]) {
  if (!madisonvilleHtml.includes(phrase)) problems.push(`Madisonville page is missing ${phrase}`);
}
if (madisonvilleHtml.includes("\u2014") || madisonvilleHtml.includes("\u2013")) {
  problems.push("Madisonville page contains a dash that is not a hyphen");
}
if (
  madisonvilleHtml.includes("Aggieland Dumpster Rentals</a>") ||
  madisonvilleHtml.includes("BCS Junk Removal</a>") ||
  madisonvilleHtml.includes("Waste Falcon</a>") ||
  madisonvilleHtml.includes("BVR Waste and Recycling</a>") ||
  madisonvilleHtml.includes("Pronto Services</a>") ||
  madisonvilleHtml.includes("Only 1 Rentals</a>") ||
  madisonvilleHtml.includes("Bin There Dump That Aggieland</a>")
) {
  problems.push("Madisonville page lists a company that does not name the city");
}

const projectHtml = must(projectSize);
for (const phrase of [
  "Size, days, included tons, and price",
  "6 pickup loads",
  "14 pickup loads",
  "roof tear-offs",
  "$425",
  "$380",
  "$42 per ton",
  "Call for quote",
  "does not guess",
  'datetime="2027-01-01"',
]) {
  if (!projectHtml.includes(phrase)) problems.push(`Project size page is missing ${phrase}`);
}
if (!projectHtml.includes(`${normalized}/guides/what-size-dumpster-for-a-roof-remodel-or-cleanout/`)) {
  problems.push("Project size page is missing its own nav link");
}

const placementHtml = must(placement);
for (const phrase of [
  "$100",
  "not on private property",
  "Nov 27, 2026",
  "Section 26-10",
  "ROWpermit@bryantx.gov",
  "979-209-5030",
  "fits in one parking space",
  "fits most residential driveways",
  "$325",
  "$385",
  "no checked rental price",
  "979-775-7171",
  "979-321-4123",
  'datetime="2027-01-01"',
  '"2026-11-27"',
]) {
  if (!placementHtml.includes(phrase)) problems.push(`Placement page is missing ${phrase}`);
}
if (!placementHtml.includes(`${normalized}/guides/where-to-put-a-dumpster-college-station-bryan/`)) {
  problems.push("Placement page is missing its own nav link");
}

const largeHtml = must(largeSizes);
for (const phrase of [
  "30 and 40 yard dumpsters",
  "$475",
  "$495",
  "$595",
  "$42 per ton",
  "Call for quote",
  "does not list a 40-yard",
  "8,000-12,000 lbs",
  "12,000-16,000 lbs",
  'datetime="2027-01-01"',
]) {
  if (!largeHtml.includes(phrase)) problems.push(`30 vs 40 page is missing ${phrase}`);
}
if (!largeHtml.includes(`${normalized}/guides/30-vs-40-yard-dumpsters/`)) {
  problems.push("30 vs 40 page is missing its own nav link");
}
if (largeHtml.includes("\u2014") || largeHtml.includes("\u2013")) {
  problems.push("30 vs 40 page contains a dash that is not a hyphen");
}

const extraDay = path.join("guides", "what-an-extra-day-costs", "index.html");
const extraDayHtml = must(extraDay);
for (const phrase of [
  "Rentals with a published extra-day fee",
  "$5 per day to extend rental",
  "$8 a day after day 10",
  "$300, $305, and $310",
  "$483",
  "$491",
  "$499",
  "does not add $8 to $425",
  "Dec 8, 2026",
  "Dec 5, 2026",
  'datetime="2027-01-01"',
]) {
  if (!extraDayHtml.includes(phrase)) problems.push(`Extra day page is missing ${phrase}`);
}
if (!extraDayHtml.includes(`${normalized}/guides/what-an-extra-day-costs/`)) {
  problems.push("Extra day page is missing its own nav link");
}
if (extraDayHtml.includes("\u2014") || extraDayHtml.includes("\u2013")) {
  problems.push("Extra day page contains a dash that is not a hyphen");
}

const perYard = path.join("guides", "price-per-yard-which-dumpster-size-is-the-best-deal", "index.html");
const perYardHtml = must(perYard);
for (const phrase of [
  "Rentals with a published yard size and a dollar price",
  "$14.875 per yard",
  "$29.50 per yard",
  "$10 per yard",
  "$21.25 per yard",
  "one third of a cent is left over",
  "does not divide those prices by 20",
  "Dec 6, 2026",
  "Dec 8, 2026",
  'datetime="2027-01-01"',
]) {
  if (!perYardHtml.includes(phrase)) problems.push(`Price per yard page is missing ${phrase}`);
}
if (!perYardHtml.includes(`${normalized}/guides/price-per-yard-which-dumpster-size-is-the-best-deal/`)) {
  problems.push("Price per yard page is missing its own nav link");
}
if (perYardHtml.includes("\u2014") || perYardHtml.includes("\u2013")) {
  problems.push("Price per yard page contains a dash that is not a hyphen");
}

const trailerHtml = must(trailer);
for (const phrase of [
  "Dump trailer prices and published roll-off prices",
  "Who each one fits",
  "$300 plus tax",
  "$450 plus tax",
  "$380",
  "$420",
  "$295",
  "$595",
  "$50 per ton",
  "Included within 20 miles of 77845",
  "fits in one parking space",
  "Fuel surcharge",
  "4 tons",
  "14 days",
  "Dec 7, 2026",
  "Dec 6, 2026",
  "Dec 8, 2026",
  "Dec 9, 2026",
  'datetime="2026-12-30"',
  'datetime="2027-01-01"',
]) {
  if (!trailerHtml.includes(phrase)) problems.push(`Dump trailer vs roll-off page is missing ${phrase}`);
}
if (!trailerHtml.includes(`${normalized}/guides/dump-trailer-vs-roll-off-dumpster/`)) {
  problems.push("Dump trailer vs roll-off page is missing its own nav link");
}
if (trailerHtml.includes("\u2014") || trailerHtml.includes("\u2013")) {
  problems.push("Dump trailer vs roll-off page contains a dash that is not a hyphen");
}

const deliveryHtml = must(path.join("guides", "same-day-or-next-day-dumpster-delivery", "index.html"));
for (const phrase of [
  "Published prices from companies that also state a delivery speed",
  "Delivery time is published. The rental price is not.",
  "call before noon",
  "when availability permits",
  "one to two business days",
  "$365",
  "$380",
  "$420",
  "$425",
  "$475",
  "$100 off",
  "not stored as a rental price",
  "page not found",
  "Dec 8, 2026",
  "Dec 7, 2026",
  "Dec 5, 2026",
  "Dec 9, 2026",
  "Dec 13, 2026",
  'datetime="2027-01-01"',
]) {
  if (!deliveryHtml.includes(phrase)) problems.push(`Delivery speed page is missing ${phrase}`);
}
if (!deliveryHtml.includes(`${normalized}/guides/same-day-or-next-day-dumpster-delivery/`)) {
  problems.push("Delivery speed page is missing its own nav link");
}
if (deliveryHtml.includes("\u2014") || deliveryHtml.includes("\u2013")) {
  problems.push("Delivery speed page contains a dash that is not a hyphen");
}

const lengthHtml = must(path.join("guides", "how-long-is-the-dumpster", "index.html"));
for (const phrase of [
  "A dollar price and a printed box size",
  "Length, width, and height are not printed",
  "A box size is printed. The rental price is not.",
  "14 ft long",
  "22 ft long",
  "does not say which number is the length",
  "22L x 8W x 3.5H",
  "does not name the unit",
  "60 feet",
  "23 feet",
  "6 to 8 pickup loads",
  "similar amount of space as an F250",
  "fits in one parking space",
  "$365",
  "$425",
  "$475",
  "$300",
  "$595",
  "did not resolve",
  "Dec 9, 2026",
  "Dec 8, 2026",
  "Dec 7, 2026",
  'datetime="2027-01-01"',
]) {
  if (!lengthHtml.includes(phrase)) problems.push(`Box length page is missing ${phrase}`);
}
if (!lengthHtml.includes(`${normalized}/guides/how-long-is-the-dumpster/`)) {
  problems.push("Box length page is missing its own nav link");
}
if (lengthHtml.includes("\u2014") || lengthHtml.includes("\u2013")) {
  problems.push("Box length page contains a dash that is not a hyphen");
}
if (/\bfeet\b/.test(lengthHtml.match(/22L x 8W x 3\.5H[\s\S]{0,120}/)?.[0] || "")) {
  problems.push("Box length page calls an unnamed Texas Disposal Systems unit feet");
}

const twoRates = path.join("guides", "rocking-h-32-or-73-per-ton", "index.html");
const twoRatesHtml = must(twoRates);
for (const phrase of [
  "Rocking H base prices",
  "If every ton is billed",
  "does not average",
  "does not state included tons",
  "not the same kind of number",
  "$295",
  "$327",
  "$559",
  "$641",
  "$887",
  "$32",
  "$73",
  "6,000 lbs",
  "page not found",
  "did not resolve",
  "Dec 15, 2026",
  "Dec 11, 2026",
  "Dec 10, 2026",
  "Dec 8, 2026",
  'datetime="2026-12-30"',
]) {
  if (!twoRatesHtml.includes(phrase)) problems.push(`Two ton rates page is missing ${phrase}`);
}
if (!twoRatesHtml.includes(`${normalized}/guides/rocking-h-32-or-73-per-ton/`)) {
  problems.push("Two ton rates page is missing its own nav link");
}
if (twoRatesHtml.includes("\u2014") || twoRatesHtml.includes("\u2013")) {
  problems.push("Two ton rates page contains a dash that is not a hyphen");
}

const extraFeesHtml = must(path.join("guides", "extra-fees-tires-freon-swaps-and-travel", "index.html"));
for (const phrase of [
  "Published mid-rental swap price",
  "Tires, Freon, swaps, travel, and moving the dumpster",
  "$10 each",
  "$25 each",
  "$20 each",
  "$10 to $25",
  "$125 mid-rental swap",
  "$380",
  "$50 if delivery is farther than 20 miles",
  "Not published",
  "Not allowed",
  "does not mean the fee is free",
  "page not found",
  "Dec 12, 2026",
  'datetime="2026-12-12"',
]) {
  if (!extraFeesHtml.includes(phrase)) problems.push(`Extra fees page is missing ${phrase}`);
}
if (!extraFeesHtml.includes(`${normalized}/guides/extra-fees-tires-freon-swaps-and-travel/`)) {
  problems.push("Extra fees page is missing its own nav link");
}
if (extraFeesHtml.includes("\u2014") || extraFeesHtml.includes("\u2013")) {
  problems.push("Extra fees page contains a dash that is not a hyphen");
}

const tenDay = path.join("guides", "10-day-dumpster-prices", "index.html");
const tenDayHtml = must(tenDay);
for (const phrase of [
  "Published rentals that include 10 days",
  "$295",
  "$395",
  "$475",
  "$495",
  "$559",
  "$595",
  "$42 per ton",
  "0 tons",
  "within 25 miles of College Station",
  "does not say what days 8, 9, and 10 cost",
  "page not found",
  "Dec 16, 2026",
  "Dec 15, 2026",
  'datetime="2027-01-01"',
  'datetime="2026-12-30"',
]) {
  if (!tenDayHtml.includes(phrase)) problems.push(`10-day page is missing ${phrase}`);
}
if (!tenDayHtml.includes(`${normalized}/guides/10-day-dumpster-prices/`)) {
  problems.push("10-day page is missing its own nav link");
}
if (tenDayHtml.includes("\u2014") || tenDayHtml.includes("\u2013")) {
  problems.push("10-day page contains a dash that is not a hyphen");
}

const perDay = path.join("guides", "price-per-day-published-dumpster-rental", "index.html");
const perDayHtml = must(perDay);
for (const phrase of [
  "Rentals that state a dollar price and included days",
  "$29.50 per included day",
  "$47.50 per included day",
  "$60 per included day",
  "one third of a cent is left over",
  "two thirds of a cent is left over",
  "4 cents under $450",
  "3 cents under $425",
  "does not list the days",
  "A county is not stored as the city",
  "Dec 17, 2026",
  "Dec 16, 2026",
  "Dec 15, 2026",
  'datetime="2027-01-01"',
  'datetime="2026-12-30"',
]) {
  if (!perDayHtml.includes(phrase)) problems.push(`Price per day page is missing ${phrase}`);
}
if (!perDayHtml.includes(`${normalized}/guides/price-per-day-published-dumpster-rental/`)) {
  problems.push("Price per day page is missing its own nav link");
}
if (perDayHtml.includes("\u2014") || perDayHtml.includes("\u2013")) {
  problems.push("Price per day page contains a dash that is not a hyphen");
}

const askQuote = path.join("guides", "call-for-quote-dumpster-companies-what-to-ask", "index.html");
const askQuoteHtml = must(askQuote);
for (const phrase of [
  "Call for quote rentals. No dollar price is published.",
  "A day count or a weight limit is published. The dollar price is not.",
  "14 days",
  "4 tons included",
  "936-825-2444",
  "979-314-3238",
  "$100 off",
  "not a rental price",
  "does not estimate a base rate",
  "Dec 18, 2026",
  "Dec 17, 2026",
  "Dec 16, 2026",
  "Dec 15, 2026",
  'datetime="2026-12-31"',
  'datetime="2026-12-30"',
  'datetime="2027-01-02"',
  'datetime="2027-01-01"',
]) {
  if (!askQuoteHtml.includes(phrase)) problems.push(`Call for quote page is missing ${phrase}`);
}
if (!askQuoteHtml.includes(`${normalized}/guides/call-for-quote-dumpster-companies-what-to-ask/`)) {
  problems.push("Call for quote page is missing its own nav link");
}
if (askQuoteHtml.includes("\u2014") || askQuoteHtml.includes("\u2013")) {
  problems.push("Call for quote page contains a dash that is not a hyphen");
}
if (askQuoteHtml.includes('datetime="2026-12-18"')) {
  problems.push("Call for quote page still shows the Dec 18 checked date");
}
if (askQuoteHtml.includes('datetime="2026-12-14"')) {
  problems.push("Call for quote page still shows the Dec 14 checked date");
}
if (askQuoteHtml.includes('datetime="2026-12-15"')) {
  problems.push("Call for quote page still shows the Dec 15 checked date");
}

const somervilleHtml = must(path.join("cities", "somerville", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Somerville",
  "$380",
  "$420",
  "$60 per ton",
  "Call for quote",
  "Dec 31, 2026",
  "Dec 30, 2026",
  "BCS Junk Removal",
  "Bin There Dump That Aggieland",
  "BVR Waste and Recycling",
  "Texas Commercial Waste",
]) {
  if (!somervilleHtml.includes(phrase)) problems.push(`Somerville page is missing ${phrase}`);
}
if (somervilleHtml.includes("\u2014") || somervilleHtml.includes("\u2013")) {
  problems.push("Somerville page contains a dash that is not a hyphen");
}
if (
  somervilleHtml.includes("Aggieland Dumpster Rentals</a>") ||
  somervilleHtml.includes("Rocking H Dumpsters</a>") ||
  somervilleHtml.includes("Waste Falcon</a>") ||
  somervilleHtml.includes("CTI Response</a>") ||
  somervilleHtml.includes("Pronto Services</a>") ||
  somervilleHtml.includes("Only 1 Rentals</a>") ||
  somervilleHtml.includes("Texas Disposal Systems</a>")
) {
  problems.push("Somerville page lists a company that does not name the city");
}

const franklinHtml = must(path.join("cities", "franklin", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Franklin",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 20, 2026",
  "Dec 30, 2026",
  "Dec 25, 2026",
  "Rocking H Dumpsters",
  "CTI Response",
  "Texas Commercial Waste",
]) {
  if (!franklinHtml.includes(phrase)) problems.push(`Franklin page is missing ${phrase}`);
}
if (franklinHtml.includes("\u2014") || franklinHtml.includes("\u2013")) {
  problems.push("Franklin page contains a dash that is not a hyphen");
}
if (
  franklinHtml.includes("Aggieland Dumpster Rentals</a>") ||
  franklinHtml.includes("BCS Junk Removal</a>") ||
  franklinHtml.includes("Waste Falcon</a>") ||
  franklinHtml.includes("BVR Waste and Recycling</a>") ||
  franklinHtml.includes("Pronto Services</a>") ||
  franklinHtml.includes("Only 1 Rentals</a>") ||
  franklinHtml.includes("Bin There Dump That Aggieland</a>") ||
  franklinHtml.includes("Texas Disposal Systems</a>")
) {
  problems.push("Franklin page lists a company that does not name the city");
}

const calvertHtml = must(path.join("cities", "calvert", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Calvert",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 21, 2026",
  "Dec 30, 2026",
  "Rocking H Dumpsters",
  "Texas Commercial Waste",
]) {
  if (!calvertHtml.includes(phrase)) problems.push(`Calvert page is missing ${phrase}`);
}
if (calvertHtml.includes("\u2014") || calvertHtml.includes("\u2013")) {
  problems.push("Calvert page contains a dash that is not a hyphen");
}
if (
  calvertHtml.includes("Aggieland Dumpster Rentals</a>") ||
  calvertHtml.includes("BCS Junk Removal</a>") ||
  calvertHtml.includes("Waste Falcon</a>") ||
  calvertHtml.includes("BVR Waste and Recycling</a>") ||
  calvertHtml.includes("Pronto Services</a>") ||
  calvertHtml.includes("Only 1 Rentals</a>") ||
  calvertHtml.includes("Bin There Dump That Aggieland</a>") ||
  calvertHtml.includes("Texas Disposal Systems</a>") ||
  calvertHtml.includes("CTI Response</a>")
) {
  problems.push("Calvert page lists a company that does not name the city");
}

const bremondHtml = must(path.join("cities", "bremond", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Bremond",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 22, 2026",
  "Dec 30, 2026",
  "Rocking H Dumpsters",
  "Texas Commercial Waste",
]) {
  if (!bremondHtml.includes(phrase)) problems.push(`Bremond page is missing ${phrase}`);
}
if (bremondHtml.includes("\u2014") || bremondHtml.includes("\u2013")) {
  problems.push("Bremond page contains a dash that is not a hyphen");
}
if (
  bremondHtml.includes("Aggieland Dumpster Rentals</a>") ||
  bremondHtml.includes("BCS Junk Removal</a>") ||
  bremondHtml.includes("Waste Falcon</a>") ||
  bremondHtml.includes("BVR Waste and Recycling</a>") ||
  bremondHtml.includes("Pronto Services</a>") ||
  bremondHtml.includes("Only 1 Rentals</a>") ||
  bremondHtml.includes("Bin There Dump That Aggieland</a>") ||
  bremondHtml.includes("Texas Disposal Systems</a>") ||
  bremondHtml.includes("CTI Response</a>")
) {
  problems.push("Bremond page lists a company that does not name the city");
}

const kurtenHtml = must(path.join("cities", "kurten", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Kurten",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 31, 2026",
  "Dec 26, 2026",
  "Jan 1, 2027",
  "Rocking H Dumpsters",
  "Bin There Dump That Aggieland",
  "Texas Commercial Waste",
  "Texas Disposal Systems",
]) {
  if (!kurtenHtml.includes(phrase)) problems.push(`Kurten page is missing ${phrase}`);
}
if (kurtenHtml.includes("\u2014") || kurtenHtml.includes("\u2013")) {
  problems.push("Kurten page contains a dash that is not a hyphen");
}
if (
  kurtenHtml.includes("Aggieland Dumpster Rentals</a>") ||
  kurtenHtml.includes("BCS Junk Removal</a>") ||
  kurtenHtml.includes("Waste Falcon</a>") ||
  kurtenHtml.includes("BVR Waste and Recycling</a>") ||
  kurtenHtml.includes("Pronto Services</a>") ||
  kurtenHtml.includes("Only 1 Rentals</a>") ||
  kurtenHtml.includes("CTI Response</a>")
) {
  problems.push("Kurten page lists a company that does not name the city");
}

const centervilleHtml = must(path.join("cities", "centerville", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Centerville",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 24, 2026",
  "Dec 30, 2026",
  "Rocking H Dumpsters",
  "Texas Commercial Waste",
]) {
  if (!centervilleHtml.includes(phrase)) problems.push(`Centerville page is missing ${phrase}`);
}
if (centervilleHtml.includes("\u2014") || centervilleHtml.includes("\u2013")) {
  problems.push("Centerville page contains a dash that is not a hyphen");
}
if (
  centervilleHtml.includes("Aggieland Dumpster Rentals</a>") ||
  centervilleHtml.includes("BCS Junk Removal</a>") ||
  centervilleHtml.includes("Waste Falcon</a>") ||
  centervilleHtml.includes("BVR Waste and Recycling</a>") ||
  centervilleHtml.includes("Pronto Services</a>") ||
  centervilleHtml.includes("Only 1 Rentals</a>") ||
  centervilleHtml.includes("Bin There Dump That Aggieland</a>") ||
  centervilleHtml.includes("Texas Disposal Systems</a>") ||
  centervilleHtml.includes("CTI Response</a>")
) {
  problems.push("Centerville page lists a company that does not name the city");
}

const bediasHtml = must(path.join("cities", "bedias", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Bedias",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 25, 2026",
  "Dec 31, 2026",
  "Dec 30, 2026",
  "Rocking H Dumpsters",
  "Texas Commercial Waste",
  "BVR Waste and Recycling",
]) {
  if (!bediasHtml.includes(phrase)) problems.push(`Bedias page is missing ${phrase}`);
}
if (bediasHtml.includes("\u2014") || bediasHtml.includes("\u2013")) {
  problems.push("Bedias page contains a dash that is not a hyphen");
}
if (
  bediasHtml.includes("Aggieland Dumpster Rentals</a>") ||
  bediasHtml.includes("BCS Junk Removal</a>") ||
  bediasHtml.includes("Waste Falcon</a>") ||
  bediasHtml.includes("Pronto Services</a>") ||
  bediasHtml.includes("Only 1 Rentals</a>") ||
  bediasHtml.includes("Bin There Dump That Aggieland</a>") ||
  bediasHtml.includes("Texas Disposal Systems</a>") ||
  bediasHtml.includes("CTI Response</a>")
) {
  problems.push("Bedias page lists a company that does not name the city");
}

const buffaloHtml = must(path.join("cities", "buffalo", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Buffalo",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 26, 2026",
  "Rocking H Dumpsters",
  "Texas Commercial Waste",
]) {
  if (!buffaloHtml.includes(phrase)) problems.push(`Buffalo page is missing ${phrase}`);
}
if (buffaloHtml.includes("\u2014") || buffaloHtml.includes("\u2013")) {
  problems.push("Buffalo page contains a dash that is not a hyphen");
}
if (
  buffaloHtml.includes("Aggieland Dumpster Rentals</a>") ||
  buffaloHtml.includes("BCS Junk Removal</a>") ||
  buffaloHtml.includes("Waste Falcon</a>") ||
  buffaloHtml.includes("BVR Waste and Recycling</a>") ||
  buffaloHtml.includes("Pronto Services</a>") ||
  buffaloHtml.includes("Only 1 Rentals</a>") ||
  buffaloHtml.includes("Bin There Dump That Aggieland</a>") ||
  buffaloHtml.includes("Texas Disposal Systems</a>") ||
  buffaloHtml.includes("CTI Response</a>")
) {
  problems.push("Buffalo page lists a company that does not name the city");
}

const normangeeHtml = must(path.join("cities", "normangee", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Normangee",
  "$295",
  "$395",
  "$495",
  "$595",
  "Dec 30, 2026",
  "Dec 31, 2026",
  "Rocking H Dumpsters",
]) {
  if (!normangeeHtml.includes(phrase)) problems.push(`Normangee page is missing ${phrase}`);
}
if (normangeeHtml.includes("\u2014") || normangeeHtml.includes("\u2013")) {
  problems.push("Normangee page contains a dash that is not a hyphen");
}
if (
  normangeeHtml.includes("Aggieland Dumpster Rentals</a>") ||
  normangeeHtml.includes("BCS Junk Removal</a>") ||
  normangeeHtml.includes("Waste Falcon</a>") ||
  normangeeHtml.includes("BVR Waste and Recycling</a>") ||
  normangeeHtml.includes("Pronto Services</a>") ||
  normangeeHtml.includes("Only 1 Rentals</a>") ||
  normangeeHtml.includes("Bin There Dump That Aggieland</a>") ||
  normangeeHtml.includes("Texas Disposal Systems</a>") ||
  normangeeHtml.includes("CTI Response</a>") ||
  normangeeHtml.includes("Texas Commercial Waste</a>")
) {
  problems.push("Normangee page lists a company that does not name the city");
}

const wheelockHtml = must(path.join("cities", "wheelock", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Wheelock",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 30, 2026",
  "Jan 1, 2027",
  "Rocking H Dumpsters",
  "Texas Commercial Waste",
]) {
  if (!wheelockHtml.includes(phrase)) problems.push(`Wheelock page is missing ${phrase}`);
}
if (wheelockHtml.includes("\u2014") || wheelockHtml.includes("\u2013")) {
  problems.push("Wheelock page contains a dash that is not a hyphen");
}
if (
  wheelockHtml.includes("Aggieland Dumpster Rentals</a>") ||
  wheelockHtml.includes("BCS Junk Removal</a>") ||
  wheelockHtml.includes("Waste Falcon</a>") ||
  wheelockHtml.includes("BVR Waste and Recycling</a>") ||
  wheelockHtml.includes("Pronto Services</a>") ||
  wheelockHtml.includes("Only 1 Rentals</a>") ||
  wheelockHtml.includes("Bin There Dump That Aggieland</a>") ||
  wheelockHtml.includes("Texas Disposal Systems</a>") ||
  wheelockHtml.includes("CTI Response</a>")
) {
  problems.push("Wheelock page lists a company that does not name the city");
}

const wixonHtml = must(path.join("cities", "wixon-valley", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Wixon Valley",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 30, 2026",
  "Dec 29, 2026",
  "Rocking H Dumpsters",
  "Texas Commercial Waste",
]) {
  if (!wixonHtml.includes(phrase)) problems.push(`Wixon Valley page is missing ${phrase}`);
}
if (wixonHtml.includes("\u2014") || wixonHtml.includes("\u2013")) {
  problems.push("Wixon Valley page contains a dash that is not a hyphen");
}
if (
  wixonHtml.includes("Aggieland Dumpster Rentals</a>") ||
  wixonHtml.includes("BCS Junk Removal</a>") ||
  wixonHtml.includes("Waste Falcon</a>") ||
  wixonHtml.includes("BVR Waste and Recycling</a>") ||
  wixonHtml.includes("Pronto Services</a>") ||
  wixonHtml.includes("Only 1 Rentals</a>") ||
  wixonHtml.includes("Bin There Dump That Aggieland</a>") ||
  wixonHtml.includes("Texas Disposal Systems</a>") ||
  wixonHtml.includes("CTI Response</a>")
) {
  problems.push("Wixon Valley page lists a company that does not name the city");
}

const jewettHtml = must(path.join("cities", "jewett", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Jewett",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Dec 30, 2026",
  "Rocking H Dumpsters",
  "Texas Commercial Waste",
]) {
  if (!jewettHtml.includes(phrase)) problems.push(`Jewett page is missing ${phrase}`);
}
if (jewettHtml.includes("\u2014") || jewettHtml.includes("\u2013")) {
  problems.push("Jewett page contains a dash that is not a hyphen");
}
if (
  jewettHtml.includes("Aggieland Dumpster Rentals</a>") ||
  jewettHtml.includes("BCS Junk Removal</a>") ||
  jewettHtml.includes("Waste Falcon</a>") ||
  jewettHtml.includes("BVR Waste and Recycling</a>") ||
  jewettHtml.includes("Pronto Services</a>") ||
  jewettHtml.includes("Only 1 Rentals</a>") ||
  jewettHtml.includes("Bin There Dump That Aggieland</a>") ||
  jewettHtml.includes("Texas Disposal Systems</a>") ||
  jewettHtml.includes("CTI Response</a>")
) {
  problems.push("Jewett page lists a company that does not name the city");
}

const northZulchHtml = must(path.join("cities", "north-zulch", "index.html"));
for (const phrase of [
  "Dumpster rental prices in North Zulch",
  "$295",
  "$395",
  "$495",
  "$595",
  "Dec 31, 2026",
  "Dec 30, 2026",
  "Rocking H Dumpsters",
]) {
  if (!northZulchHtml.includes(phrase)) problems.push(`North Zulch page is missing ${phrase}`);
}
if (northZulchHtml.includes("\u2014") || northZulchHtml.includes("\u2013")) {
  problems.push("North Zulch page contains a dash that is not a hyphen");
}
if (
  northZulchHtml.includes("Aggieland Dumpster Rentals</a>") ||
  northZulchHtml.includes("BCS Junk Removal</a>") ||
  northZulchHtml.includes("Waste Falcon</a>") ||
  northZulchHtml.includes("BVR Waste and Recycling</a>") ||
  northZulchHtml.includes("Pronto Services</a>") ||
  northZulchHtml.includes("Only 1 Rentals</a>") ||
  northZulchHtml.includes("Bin There Dump That Aggieland</a>") ||
  northZulchHtml.includes("Texas Disposal Systems</a>") ||
  northZulchHtml.includes("CTI Response</a>") ||
  northZulchHtml.includes("Texas Commercial Waste</a>")
) {
  problems.push("North Zulch page lists a company that does not name the city");
}


const marquezHtml = must(path.join("cities", "marquez", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Marquez",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Jan 1, 2027",
  "Dec 30, 2026",
  "Rocking H Dumpsters",
  "Texas Commercial Waste",
]) {
  if (!marquezHtml.includes(phrase)) problems.push(`Marquez page is missing ${phrase}`);
}
if (marquezHtml.includes("\u2014") || marquezHtml.includes("\u2013")) {
  problems.push("Marquez page contains a dash that is not a hyphen");
}
if (
  marquezHtml.includes("Aggieland Dumpster Rentals</a>") ||
  marquezHtml.includes("BCS Junk Removal</a>") ||
  marquezHtml.includes("Waste Falcon</a>") ||
  marquezHtml.includes("BVR Waste and Recycling</a>") ||
  marquezHtml.includes("Pronto Services</a>") ||
  marquezHtml.includes("Only 1 Rentals</a>") ||
  marquezHtml.includes("Bin There Dump That Aggieland</a>") ||
  marquezHtml.includes("Texas Disposal Systems</a>") ||
  marquezHtml.includes("CTI Response</a>")
) {
  problems.push("Marquez page lists a company that does not name the city");
}

const leonaHtml = must(path.join("cities", "leona", "index.html"));
for (const phrase of [
  "Dumpster rental prices in Leona",
  "$295",
  "$395",
  "$495",
  "$595",
  "Call for quote",
  "Jan 2, 2027",
  "Dec 30, 2026",
  "Rocking H Dumpsters",
  "Texas Commercial Waste",
]) {
  if (!leonaHtml.includes(phrase)) problems.push(`Leona page is missing ${phrase}`);
}
if (leonaHtml.includes("\u2014") || leonaHtml.includes("\u2013")) {
  problems.push("Leona page contains a dash that is not a hyphen");
}
if (
  leonaHtml.includes("Aggieland Dumpster Rentals</a>") ||
  leonaHtml.includes("BCS Junk Removal</a>") ||
  leonaHtml.includes("Waste Falcon</a>") ||
  leonaHtml.includes("BVR Waste and Recycling</a>") ||
  leonaHtml.includes("Pronto Services</a>") ||
  leonaHtml.includes("Only 1 Rentals</a>") ||
  leonaHtml.includes("Bin There Dump That Aggieland</a>") ||
  leonaHtml.includes("Texas Disposal Systems</a>") ||
  leonaHtml.includes("CTI Response</a>")
) {
  problems.push("Leona page lists a company that does not name the city");
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log(`Built HTML check passed for ${pages.size} pages.`);
