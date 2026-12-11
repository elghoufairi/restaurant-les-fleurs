# Restaurant Les Fleurs — SEO Implementation Report

**Prepared:** 10 December 2026

**Scope:** On-site and local SEO for the existing French/English single-page website. Hosting and account configuration were not changed.

## Work completed

- Added build-time React prerendering so the page’s main copy, menu, contact details, and headings are present in the initial HTML; the client now hydrates that markup.
- Added French and English title/description/social metadata, a canonical URL, robots directives, an Open Graph image, and a `Restaurant` JSON-LD record with the listed address, phone, cuisine categories, and map coordinates.
- Added `public/robots.txt` and a sitemap containing the canonical homepage. The sitemap intentionally has one URL because the site currently has one route.
- Updated the homepage H1 and introductory copy to describe Moroccan cuisine in Casablanca and the broader menu without making “best” claims.
- Removed the hardcoded review score/count and unverified placeholder email/social links. Structured data omits hours, prices, and ratings because public listings conflict or the owner’s current details are unavailable.
- Added bilingual, asset-accurate alt descriptions for the reusable menu photos.
- Re-encoded five large, reusable JPEGs at quality 82 without changing their pixel dimensions. Their combined size went from **4.02 MB to 0.80 MB**, a reduction of about **80%**. The new image byte versions are in the site assets; original copies were retained in the machine’s temporary backup directory during this work.
- The location section contains a 12-second fallback with the address and a Google Maps directions link if the embed does not load or errors. Cross-origin iframe restrictions mean a map that fires `load` but renders blank cannot be positively detected by the page.

## Keyword and competitor findings

The separate [keyword research and mapping](seo-keyword-research.md) covers all 21 supplied French and English queries. The homepage is mapped to natural local intent such as *restaurant marocain à Casablanca*. Dish-specific terms should only be emphasized after the owner confirms the live menu. “Best” and “near Casa Port” are not used as claims without substantiation.

The reviewed competitor patterns include La Sqala’s location/menu structure, Al Mounia’s distinct heritage positioning, and La Bavaroise’s French/international brasserie positioning. Listings and discovery pages appear prominently for broad comparison queries, so consistent restaurant details and legitimate local citations are practical opportunities. Sources: [La Sqala](https://sqala.ma/), [Al Mounia](https://almouniacasablanca.com/), [La Bavaroise profile](https://www.booknbook.ma/en/restaurant/la-bavaroise/profile), [CityBook listing](https://citybook.ma/casablanca/restaurant-marocain/restaurant-les-fleurs), and [Tripadvisor listing](https://www.tripadvisor.com/Restaurant_Review-g293732-d2071595-Reviews-Restaurant_Les_Fleurs-Casablanca_Casablanca_Settat.html).

No search-volume, difficulty, backlink-score, or exact Google-position data is claimed. Google Keyword Planner, Search Console, a backlink index, and Google Business Profile owner access were not available. The listed third-party pages link the site to `restaurantdesfleurs.com`, but the live HTTPS endpoint could not be fetched from this environment; confirm the canonical host, TLS, and redirect behavior after deployment.

## Verification

- `npm run build` passed with TypeScript and Vite. The build used a new temporary output directory so it did not overwrite pre-existing staged files in `dist`.
- The prerendered HTML was inspected: it contains a single H1, the French page copy before JavaScript runs, the canonical URL, and valid `Restaurant` JSON-LD.
- Five image assets were visually reviewed during compression. Their pixel dimensions were preserved.
- Vite still reports the Three.js core chunk at about **683 KB minified / 176 KB gzip**, above its 500 KB warning threshold. It remains dynamically split, but that warning is not resolved by this SEO work.
- No live Google indexing, map network request, production console, Core Web Vitals, or responsive browser run could be verified from this environment.

## Owner checks before relying on the details

1. Confirm that `https://restaurantdesfleurs.com/` is the preferred live host and that HTTP, `www`, and alternate hosts redirect to it.
2. Confirm the exact address, pin, phone number, opening hours, and menu details. Public listings agree on the phone but show conflicting hours. The page still displays `07:00–00:30`; one fish item's price was not supplied and is displayed as unlisted. The schema does not publish hours or prices.
3. Provide the real reservation/contact destination, WhatsApp number, email, and official social URLs. The contact form currently displays a local success state but does not transmit a message.
4. Claim/update the Google Business Profile: primary category, NAP, hours, menu link, photos, booking/contact links, and map pin. Ask customers for honest reviews and respond to them; never add a static review count to the site.
5. Verify the domain in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, inspect the homepage, and check indexing and mobile Core Web Vitals after deployment.

## 90-day follow-up

- **Days 1–14:** Confirm the owner facts above, fix the live canonical/redirects, validate the deployed sitemap and JSON-LD, and establish Search Console and Business Profile baselines.
- **Days 15–45:** Correct restaurant listings to one consistent name/address/phone/hours set; confirm the supplied menu is current; add original photos with accurate captions and alt text. Seek relevant local food, tourism, and city-directory citations.
- **Days 46–90:** Review Search Console queries, calls, direction clicks, menu engagement, and profile actions monthly. Improve page copy for queries that receive impressions, collect genuine customer feedback, and only create additional landing pages when there is enough distinct, useful content for them.

## Files changed for SEO

- `index.html`
- `package.json`
- `scripts/build-with-prerender.mjs`
- `src/seo/RenderApp.tsx`
- `src/main.tsx`
- `src/context/LanguageContext.tsx`
- `src/data/seoMetadata.ts`
- `src/data/imageAltText.ts`
- `src/data/restaurantData.ts`
- `src/data/translations.ts`
- `src/types/restaurant.ts`
- `src/hooks/useMediaPreferences.ts`
- `src/components/layout/Footer.tsx`
- `src/components/sections/AboutSection.tsx`
- `src/components/sections/ContactSection.tsx`
- `src/components/sections/HeroSection.tsx`
- `src/components/sections/ReviewsSection.tsx`
- `src/components/sections/SpecialitiesSection.tsx`
- `src/components/ui/TiltMenuCard.tsx`
- `public/robots.txt`
- `public/sitemap.xml`
- `public/images/dish-dessert.jpg`
- `public/images/dish-entree.jpg`
- `public/images/dish-grill.jpg`
- `public/images/dish-seafood.jpg`
- `public/images/story-table.jpg`
- `docs/seo-keyword-research.md`
