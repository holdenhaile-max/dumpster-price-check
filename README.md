# Dumpster Price Check

Dumpster rental prices, checked.

An independent, static comparison of named dumpster and roll-off companies. Version 1 covers College Station, Bryan, Iola, Navasota, Caldwell, Brenham, Hearne, Madisonville, Somerville, and Franklin, Texas. Prices live in data files. The pages are templates, so a later city or a later guide does not need a new layout.

There is no server, no database, no tracker, and no custom domain. The built site is a `dist/` folder.

The public URL is the GitHub Pages project site:

`https://holdenhaile-max.github.io/dumpster-price-check/`

## Run it locally

Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

The dev server defaults to port 4321. Open `http://localhost:4321/dumpster-price-check/`.

```bash
npm run build
npm run preview
```

`npm run check:copy` fails if page copy in `src/` contains an em dash or an en dash. `npm test` checks the price files. `npm run build` runs both, then builds the site and checks the HTML.

## Where the facts live

| What you are adding | File |
| --- | --- |
| A company and its prices | `src/data/companies/<id>.json` |
| A city page | `src/data/cities/<id>.json` |
| A written comparison | `src/content/guides/<id>.mdx` |

Company files hold every price, date, and gap. Each offer has `sourceUrl`, `sourceLabel`, `checked`, and a `status` of `verified`, `quote`, `conflict`, or `unverified`. An unknown number is `null`. The templates render that as "Not listed". A company with no published dollar price uses `status: "quote"` and `price: null`, which renders as "Call for quote". If the company's page cannot be read, set `status` to `unverified` and leave `checked` on the last day the page was actually read. Do not invent a price to fill a hole.

Schemas are in `src/content.config.ts`. A bad file fails the build.

The research notes for the Nov 19, 2026 check are in `src/data/sources.md`.

## Update a price

1. Open the company file in `src/data/companies/`.
2. Change the offer fields that the company page actually states. Set `checked` to the day you read the page.
3. If two official pages disagree, keep `status` as `conflict`, show the page you are using in the number fields, and say what the other page says in `shortNote`.
4. If a fact is missing, leave it `null`. Do not write 0 unless the page says zero.
5. Run `npm run build`.

## Add a page

A new city:

1. Add `src/data/cities/<id>.json` with `name`, `state`, `title`, `description`, `summary`, `order`, and `faqs`.
2. Put that city id in `cities` on each company that serves it.
3. The page is `/cities/<id>`. It is listed on the home page and the cities index. No new Astro file.

A new guide, such as weekend prices or what can go in a dumpster:

1. Add `src/content/guides/<id>.mdx`.
2. Front matter needs `title`, `description`, `eyebrow`, `updated` (`YYYY-MM-DD`), `order`, `featured`, `tables`, `faqs`, and `sources`.
3. A `tables` entry is a filter. Examples:

```yaml
tables:
  - caption: Weekend rentals
    maxDays: 3
    pricedOnly: true
    exactDays: true
    product: rental
```

`days: 7` keeps rows that include 7 days. `exactDays: true` drops rows that only call 7 days typical. `pricedOnly: true` drops Call for quote. `sizes: "10,15,20"` keeps those yard sizes. `product: rental` drops swaps.

4. In the body, you can pull another table without retyping rates:

```mdx
import PriceTable from "../../components/PriceTable.astro";

<PriceTable caption="What the booking page left blank" only="waste-falcon/10-yard" />
```

5. Run `npm run build`. The guide is `/guides/<id>`. Set `featured: true` to add a card on the home page.

## Deploy on GitHub Pages

The site is static. GitHub Actions builds it and deploys with the official Pages actions. The workflow is `.github/workflows/deploy.yml`. It runs on every push to `main`.

No new GitHub account is created by this repo. Use the existing account `holdenhaile-max`.

The build sets `PUBLIC_BASE_PATH` to `/dumpster-price-check`, so links, the favicon, canonical URLs, Open Graph URLs, `robots.txt`, and `sitemap-index.xml` include that path. There is no `CNAME` file and no custom domain.

Node 22.23.4 is selected in the workflow. The `engines` field in `package.json` asks for 22.23.4 or newer.

## What this version checked

Facts were read from company pages on November 19, 2026. On November 20, 2026, Aggieland Dumpster Rentals, BCS Junk Removal, and Waste Falcon were read again. Their published dollar amounts were the same, so only those checked dates moved. On November 21, 2026, Bin There Dump That Aggieland, CTI Response, and Pronto Services were read again. None of them published a dollar rental price, so those prices stayed Call for quote and only the checked dates moved. On November 22, 2026, BVR Waste and Recycling, Texas Commercial Waste, and Texas Disposal Systems were read again. None of them published a dollar rental price. Texas Disposal Systems did publish dimensions and hold weights, and the page does not name the unit, so the file records the dimensions as printed. On November 23, 2026, Aggieland Dumpster Rentals, Waste Falcon, and BCS Junk Removal were read again. The published rental prices were the same, so only those checked dates moved. Waste Falcon's booking pages and marketing page still disagree on the per-ton fee and the extra day, so those rows stay marked sources disagree. On November 24, 2026, Bin There Dump That Aggieland, CTI Response, and Pronto Services were read again. None of them published a dollar rental price. Bin There Dump That Aggieland did publish box dimensions, and the call buttons now list 346-742-1020. The homepage business details list 346-590-7202. The homepage prints 41900 N. MIll Drive, Magnolia, Texas 77354, with that spelling of MIll. The old Bryan suite address and 979-205-7587 were not on the pages read that day. On November 25, 2026, BVR Waste and Recycling, Texas Commercial Waste, and Texas Disposal Systems were read again. None of them published a dollar rental price. BVR now names 14, 20, and 30 yard dumpsters on the residential page and 20, 30, and 40 yard dumpsters on the commercial page, with pickup-load counts and no dollar price. Texas Disposal Systems still prints the same dimensions and hold weights, and it now names a project use for each size. The price is still customized. A nearby city page was not added, because fewer than two priced companies name Navasota, Caldwell, Hearne, Madisonville, Franklin, or Anderson. The new page is the project size guide. A missing fact says Not listed. A company that does not publish a dollar price says Call for quote. Two company sites did not load and are named on the About page, not in the price table.

On November 26, 2026, Aggieland Dumpster Rentals, BCS Junk Removal, and Waste Falcon were read again. The published rental prices were the same, so only those checked dates moved. Waste Falcon's booking pages and marketing page still disagree on the per-ton fee and the extra day. Rocking H Dumpsters was added from its own item pages: 10-yard $295, 20-yard $395, 30-yard $495, and 40-yard $595, each for up to 10 days. Tonnage is $32 or $73 per ton, and the page does not say which rate applies. Included tons, the fuel surcharge amount, and tax are not stated. It is listed for College Station and Bryan. No other city page was added.

On November 28, 2026, Bin There Dump That Aggieland, BVR Waste and Recycling, and Texas Commercial Waste were read again. None of them published a dollar rental price, so those prices stayed Call for quote and only the checked dates moved to 2026-11-28. The new page is Iola, because BCS Junk Removal and Rocking H Dumpsters both name Iola and both publish dollar prices. Those two price files were read the same day and the dollar amounts matched, so their checked dates stay 2026-11-26. BVR and Texas Commercial Waste also name Iola and do not publish a dollar price, so they are on the Iola page as Call for quote. Navasota, Caldwell, Hearne, Madisonville, Franklin, and Snook still do not have two priced companies. 5stardumps.com did not resolve. Only 1 Rentals in Navasota publishes no dollar price, so it was not added.

On November 29, 2026, Texas Disposal Systems, Aggieland Dumpster Rentals, and BCS Junk Removal were read again. No rental price changed. Texas Disposal Systems still publishes no dollar price, so those rows stay Call for quote. Aggieland is still $300, $350, $400, and $450 plus tax. BCS is still $380 for 3 days and $420 for 7 days, with a $60 per ton dump fee. Those checked dates moved to 2026-11-29. The new page is Navasota. BCS names Navasota on its terms page and publishes those prices. Texas Disposal Systems names select areas of Navasota and publishes no dollar price. CTI Response, Bin There Dump That Aggieland, and Texas Commercial Waste name Navasota and publish no dollar price. Their checked dates stay on the earlier reads. Only 1 Rentals was added from its own roll-off page: a 30-yard and a 40-yard, 14 days, 4 tons included, and no dollar price, so those rows say Call for quote. Aggieland serves Grimes County and does not name Navasota, so those prices are not on the Navasota page.

On November 30, 2026, Rocking H Dumpsters, Waste Falcon, and ME3 Junk Solutions were read again. No dollar amount changed. Rocking H is still $295, $395, $495, and $595 for up to 10 days. Waste Falcon is still $365, $380, $380 for the 15-yard swap, $425, and $475. The 20-yard and 30-yard booking pages still say $42 per ton and $8 a day after day 10, and the marketing page still says $45 per ton and $8 a day after day 7, so those rows stay marked sources disagree. ME3 is still a $150 minimum, $225, $450, $650, and about $900 for a full load. Those checked dates moved to 2026-11-30. 979 Junk Removal was not re-read, so that date stays 2026-11-22. No new city page was added. Caldwell, Hearne, Madisonville, Franklin, Somerville, Calvert, Anderson, and Snook still do not have two companies that publish a dollar rental price and name the city. Waste Falcon's Hearne, Madisonville, and Caldwell pages say to call for a quote and do not print a dollar price. The booking pages still limit the displayed price to 25 miles of College Station.

On December 1, 2026, CTI Response, Pronto Services, and 979 Junk Removal were read again. CTI and Pronto still publish no dollar rental price, so those rows stay Call for quote and the checked dates moved to 2026-12-01. The 979 homepage ranges were the same, so those prices stayed and that checked date moved to 2026-12-01. The pricing page added a $50 minimum, a TV at $25 to $50, a small table at $30 to $50, a dining table at $50 to $75, a desk at $40 to $60, a bookshelf at $25 to $45, a dishwasher at $40 to $60, a grill at $40 to $60, a lawn mower at $40 to $60, exercise equipment at $40 to $100, and a large pile of branches at $50 to $150. No new city page was added. Caldwell, Hearne, Madisonville, Brenham, Franklin, Calvert, Somerville, Anderson, and Snook still do not have two companies that publish a dollar dumpster price and name the city. 979 names several of those towns for junk hauling, and that is not a dumpster rental price.

On December 3, 2026, BCS Junk Removal, Aggieland Dumpster Rentals, and Only 1 Rentals were read again. No dollar amount changed. Aggieland is still $300, $350, $400, and $450 plus tax. BCS is still $380 for 3 days and $420 for 7 days, with a $60 per ton dump fee. The junk removal amounts are still a $125 minimum, furniture and appliances at $20 to $30 each, a full 15-yard haul-off at $650, a 45-minute live load at $325, and a 90-minute live load at $385. Only 1 Rentals still publishes no dollar rental price. Those checked dates moved to 2026-12-03. The new page is Caldwell. BCS names Caldwell on its terms page and publishes those prices. Texas Disposal Systems names select areas of Caldwell and publishes no dollar price. CTI Response, Bin There Dump That Aggieland, and Texas Commercial Waste name Caldwell and publish no dollar price. Their checked dates stay on the earlier reads. Aggieland's FAQ does not name Caldwell, so those prices are not on the Caldwell page. Waste Falcon's Caldwell page says to call for a quote and does not print a dollar price, so that booking price was not copied onto Caldwell.

On December 5, 2026, CTI Response, Pronto Services, and Bin There Dump That Aggieland were read again. None of them published a dollar rental price, so those rows stay Call for quote and the checked dates moved to 2026-12-05. No nearby town had two companies with a dollar rental price on their own pages. Hearne, Madisonville, and Franklin are priced by Rocking H Dumpsters only. Brenham is priced by BCS Junk Removal only. Hempstead, Huntsville, and Anderson have no priced company. The new page is the extra day guide. Rocking H is $5 per day after 10 days. The Waste Falcon 30-yard booking page is $8 a day after day 10. The 20-yard booking page leaves days 8, 9, and 10 unpriced, so that row is not added into a total.

On December 6, 2026, BVR Waste and Recycling, Texas Commercial Waste, and Aggieland Dumpster Rentals were read again. No dollar amount changed. BVR and Texas Commercial Waste still publish no dollar rental price, so those rows stay Call for quote. Aggieland is still $300, $350, $400, and $450 plus tax, with 2 tons included, $50 per ton after that, and a $125 mid-rental swap. The FAQ still says delivery further than 20 miles from the College Station shop is $50. Those checked dates moved to 2026-12-06. No nearby town had two companies with a dollar rental price on their own pages. Hearne, Madisonville, and Franklin are still priced by Rocking H only. Brenham and Somerville are still priced by BCS only. Anderson, Snook, and Huntsville still have no priced company. The new page is the price per yard guide. It divides the published price by the published yard size. Rocking H's 40-yard is $595 for up to 10 days, which is $14.875 per yard. Aggieland is not divided, because the yard size is not exact.

On December 7, 2026, BCS Junk Removal, Only 1 Rentals, and Rocking H Dumpsters were read again. No dollar amount changed. BCS is still $380 for 3 days and $420 for 7 days, with a $60 per ton dump fee. The junk removal amounts are still a $125 minimum, furniture and appliances at $20 to $30 each, a full 15-yard haul-off at $650, a 45-minute live load at $325, and a 90-minute live load at $385. Only 1 Rentals still publishes no dollar rental price. Rocking H is still $295, $395, $495, and $595 for up to 10 days. Those checked dates moved to 2026-12-07. The pricing page says BCS has different sizes of containers. The dumpster page still lists a 15-yard only, so no size was added. The new page is the dump trailer vs roll-off guide. It uses the Aggieland trailer prices already in the file and the roll-off prices that already name a dollar amount. Aggieland was not re-read on this pass.

On December 8, 2026, Texas Disposal Systems, Waste Falcon, and Bin There Dump That Aggieland were read again. No rental price changed. Waste Falcon is still $365, $380, $380 for the 15-yard swap, $425, and $475. The 20-yard and 30-yard booking pages still say $42 per ton and $8 a day after day 10, and the marketing page still says $45 per ton and $8 a day after day 7, so those rows stay marked sources disagree. Texas Disposal Systems and Bin There Dump That Aggieland still publish no dollar rental price, so those rows stay Call for quote. Those checked dates moved to 2026-12-08. The Texas Disposal Systems homepage advertises $100 off any roll-off. That is not a rental price, and it was not stored as one. No nearby town had two companies with a dollar rental price on their own pages. Hearne, Madisonville, and Franklin are still priced by Rocking H only. Brenham is still priced by BCS only. Anderson and Hempstead still have no priced company. Waste Falcon's Hearne, Brenham, and Madisonville pages say to call for a quote. The new page is the same-day or next-day delivery guide. It uses the delivery-speed lines the companies publish. Waste Falcon says same-day is often available if you call before noon. BCS says next-day when availability permits. BCS was not re-read on this pass.

On December 9, 2026, CTI Response, Pronto Services, and Aggieland Dumpster Rentals were read again. CTI and Pronto were the oldest checked dates. Aggieland was next, ahead of BVR Waste and Recycling and Texas Commercial Waste only because the name comes first. No dollar amount changed. CTI and Pronto still publish no dollar rental price, so those rows stay Call for quote. Aggieland is still $300, $350, $400, and $450 plus tax, with 2 tons included, $50 per ton after that, and a $125 mid-rental swap. The FAQ still says the trailers average just under 20 yards, and it says that is equivalent to 6 to 8 pickup loads. Those checked dates moved to 2026-12-09. No nearby town had two companies with a dollar rental price on their own pages. Hearne, Madisonville, and Franklin are still priced by Rocking H only. Brenham and Somerville are still priced by BCS only. Anderson, Snook, and Huntsville still have no priced company. Frontier Waste Solutions' Hearne page and Drop and Go Dumpsters' pages print no dollar price. 5stardumps.com still did not resolve. The new page is the box length guide. Waste Falcon's 20-yard is 14 ft long at $425. The 30-yard is 22 ft long at $475. The 10-yard page prints 12' x 3' x 6.5' and does not say which number is the length. Texas Disposal Systems prints 22L x 8W x 3.5H and does not name the unit.

On December 10, 2026, BVR Waste and Recycling and Texas Commercial Waste were the companies still dated 2026-12-06. BCS Junk Removal was next, ahead of Only 1 Rentals and Rocking H Dumpsters only because the name comes first. No dollar amount changed. BVR and Texas Commercial Waste still publish no dollar rental price, so those rows stay Call for quote. BCS is still $380 for 3 days and $420 for 7 days, with a $60 per ton dump fee. The junk removal amounts are still a $125 minimum, furniture and appliances at $20 to $30 each, a full 15-yard haul-off at $650, a 45-minute live load at $325, and a 90-minute live load at $385. Those checked dates moved to 2026-12-10. No nearby town had two companies with a dollar rental price on pages that could be read that night. Hearne, Madisonville, and Franklin are still priced by Rocking H only. Brenham is still priced by BCS only. Anderson, Hempstead, and Huntsville still have no priced company whose page loaded. 5stardumps.com still did not resolve, so no price was taken from a search snippet. The new page is the cheapest-by-size guide. It ranks the published base price at 10, 15, 20, 30, and 40 yards. Rocking H is $295, $395, $495, and $595. Waste Falcon is $365, $380, $425, and $475. The 30-yard base price is lower at Waste Falcon ($475) than at Rocking H ($495). Aggieland is left out because the yard size is not exact.

On December 11, 2026, Only 1 Rentals and Rocking H Dumpsters were the companies still dated 2026-12-07. Bin There Dump That Aggieland was next, ahead of Texas Disposal Systems and Waste Falcon only because the name comes first. No dollar amount changed. Only 1 Rentals and Bin There Dump That Aggieland still publish no dollar rental price, so those rows stay Call for quote. Rocking H is still $295, $395, $495, and $595 for up to 10 days. Tonnage is still $32 or $73 per ton, and the visible price block still does not say which rate applies. Included tons are still not stated. Those checked dates moved to 2026-12-11. No nearby town had two companies with a dollar rental price on pages that could be read that night. Hearne, Madisonville, and Franklin are still priced by Rocking H only. Brenham and Somerville are still priced by BCS only. Anderson, Hempstead, and Huntsville still have no priced company whose page loaded. 5stardumps.com still did not resolve. The new page is the two ton rates guide. It bills every ton at $32, and again at $73, and it does not pick a rate. A 3-ton line in the 20-yard and 30-yard page code was not stored, because it is not in the visible price block.

On December 15, 2026, Bin There Dump That Aggieland and Rocking H Dumpsters were the companies still dated 2026-12-11. Aggieland Dumpster Rentals was next, dated 2026-12-12. No dollar amount changed. Bin There Dump That Aggieland still publishes no dollar rental price, so those rows stay Call for quote. Rocking H is still $295, $395, $495, and $595 for up to 10 days. Tonnage is still $32 or $73 per ton. Aggieland is still $300, $350, $400, and $450 plus tax, with 2 tons included and $50 per ton after that. Those checked dates moved to 2026-12-15. The new page is Madisonville. Rocking H names Madisonville and publishes those item-page prices. CTI Response and Texas Commercial Waste name Madisonville and publish no dollar price. Waste Falcon's Madisonville page says to call for a quote. Franklin and Calvert are still priced by Rocking H only and were not given a page on this pass.

On December 16, 2026, Texas Disposal Systems and Waste Falcon were the companies still dated 2026-12-12. BCS Junk Removal was next, dated 2026-12-13. No dollar amount changed. Texas Disposal Systems still publishes no dollar rental price, so those rows stay Call for quote. Waste Falcon is still $365, $380, $380 for the 15-yard swap, $425, and $475. The 20-yard and 30-yard booking pages still say $42 per ton and $8 a day after day 10, and the marketing disagreement is unchanged, so those rows stay marked sources disagree. BCS is still $380 for 3 days and $420 for 7 days, with a $60 per ton dump fee. The junk removal amounts are still a $125 minimum, furniture and appliances at $20 to $30 each, a full 15-yard haul-off at $650, a 45-minute live load at $325, and a 90-minute live load at $385. Those checked dates moved to 2026-12-16. No nearby town had two companies with a dollar rental price on pages that could be read that night. Somerville is still priced by BCS only. BVR, Bin There Dump That Aggieland, and Dillo Disposal name Somerville and do not print a dollar price. Franklin and Calvert are still priced by Rocking H only, and Rocking H was not re-read. The Waste Falcon Somerville and Franklin URLs returned page not found. The new page is the 10-day price guide. It keeps only rentals whose page states 10 days and a dollar price. Rocking H is $295, $395, $495, and $595. Waste Falcon's 30-yard is $475. The 20-yard booking page leaves days 8, 9, and 10 unpriced, so that row is not in the 10-day table.

On December 17, 2026, CTI Response and Pronto Services were the companies still dated 2026-12-13. BVR Waste and Recycling was next, dated 2026-12-14. No dollar amount changed. CTI Response, Pronto Services, and BVR Waste and Recycling still publish no dollar rental price, so those rows stay Call for quote. Those checked dates moved to 2026-12-17. No nearby town had two companies with a dollar rental price that name the town. Franklin and Calvert are still priced by Rocking H only, and Rocking H was not re-read. Somerville is still priced by BCS only, and BCS was not re-read. BVR's areas menu names Somerville and Anderson and does not print a dollar price. A county is not stored as the city, so Aggieland's Robertson County line was not copied onto Franklin. The new page is the price per day guide. It divides a published rental price by the published included days. Rocking H's 10-yard is $295 for up to 10 days, which is $29.50 per included day. Waste Falcon's 30-yard is $475 for up to 10 days, which is $47.50 per included day. BCS's 7-day price is $420, which is $60 per included day. Rows that do not state both a price and a day count are not divided.

On December 18, 2026, Only 1 Rentals and Texas Commercial Waste were the companies still dated 2026-12-14. Aggieland Dumpster Rentals was next, dated 2026-12-15. No dollar amount changed. Only 1 Rentals and Texas Commercial Waste still publish no dollar rental price, so those rows stay Call for quote. Aggieland is still $300, $350, $400, and $450 plus tax, with 2 tons included, $50 per ton after that, and a $125 mid-rental swap. Those checked dates moved to 2026-12-18. No nearby town had two companies with a dollar rental price that name the town. Franklin and Calvert are still priced by Rocking H only, and Rocking H was not re-read. Somerville is still priced by BCS only, and BCS was not re-read. Texas Commercial Waste names Franklin, Calvert, Somerville, and Anderson and does not print a dollar price. A county is not stored as the city, so Aggieland's Robertson County line was not copied onto Franklin. The new page is the call for quote guide. It lists the seven companies that do not publish a dollar rental price and the questions to ask before booking. It does not estimate a price.

On December 19, 2026, Bin There Dump That Aggieland and Rocking H Dumpsters were the companies still dated 2026-12-15. BCS Junk Removal was next, dated 2026-12-16. No dollar amount changed. Bin There Dump That Aggieland still publishes no dollar rental price, so those rows stay Call for quote. Rocking H is still $295, $395, $495, and $595 for up to 10 days. Tonnage is still $32 or $73 per ton. BCS is still $380 for 3 days and $420 for 7 days, with a $60 per ton dump fee. Those dumpster checked dates moved to 2026-12-19. The BCS junk removal checked date stays 2026-12-16, because that pricing page was not re-read. The new page is Somerville. BCS names Somerville on its terms page and publishes those prices. Bin There Dump That Aggieland, BVR Waste and Recycling, and Texas Commercial Waste name Somerville and publish no dollar price. Rocking H, CTI Response, Aggieland Dumpster Rentals, Pronto Services, Texas Disposal Systems, and Only 1 Rentals do not name Somerville. Waste Falcon's Somerville URL returned page not found. A county is not stored as the city.

On December 20, 2026, Texas Disposal Systems and Waste Falcon were the companies still dated 2026-12-16. BVR Waste and Recycling was next, dated 2026-12-17. No dollar amount changed. Texas Disposal Systems and BVR Waste and Recycling still publish no dollar rental price, so those rows stay Call for quote. Waste Falcon is still $365, $380, $380 for the 15-yard swap, $425, and $475. The 20-yard and 30-yard booking pages still say $42 per ton and $8 a day after day 10, and the marketing disagreement is unchanged, so those rows stay marked sources disagree. Those checked dates moved to 2026-12-20. The new page is Franklin. Rocking H Dumpsters names Franklin and publishes those item-page prices. CTI Response and Texas Commercial Waste name Franklin and publish no dollar price. Waste Falcon, BCS Junk Removal, Aggieland Dumpster Rentals, BVR Waste and Recycling, Bin There Dump That Aggieland, Pronto Services, Texas Disposal Systems, and Only 1 Rentals do not name Franklin. A county is not stored as the city.
