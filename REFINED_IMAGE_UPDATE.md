# Refined product imagery update

## Shared catalogue assignments

The 33 products below use `src/data/refined-images.ts`. The same assignment automatically appears in catalogue cards, category grids, Quick View, product galleries, related products and the Industries product grid. IDs refer to `public/products/refined/manifest.json`.

| Product slug | Manifest IDs: main first, then gallery |
|---|---|
| 1l-jerrycan-ratchet-cap | 6, 7, 8 |
| 1l-jerrycan-clear-bericap | 14 |
| 2l-jerrycan-ratchet-cap | 27, 28 |
| 3-5l-clear-jerrycan | 29 |
| 3l-jerrycan-bericap | 52, 29 |
| 5l-black-jerrycan-bericap | 10 |
| 5l-jerrycan-new-handle-bericap | 17, 34 |
| 5l-jerrycan-old-handle-ratchet-cap | 32 |
| 5l-white-jerrycan-old-handle-ratchet-cap | 35 |
| 30ml-bottle-clear-bericap-9g | 68 |
| 60ml-old-type-bericap-12g | 75, 73 |
| 100ml-old-type-bericap-16g | 13 |
| 100ml-new-type-bottle-bericap-16g | 12 |
| 1l-white-battery-acid-bottle-bericap-50g | 5 |
| 120ml-long-neck-bottle | 3, 2, 1, 4 |
| 200ml-round-bottle-bericap | 50, 51, 49 |
| 500ml-bottle-bericap | 16 |
| 500ml-bottle-ratchet-cap | 9 |
| 100gm-spice-jar | 23 |
| 250gm-screw-jar | 26 |
| 500cc-jar-white-45g | 30 |
| 600cc-jar | 36 |
| 800-screw-jar | 19 |
| 1000cc-jar | 56, 57 |
| 1kg-screw-jar | 18 |
| white-round-takeaway-container | 20, 21, 25, 31 |
| pet-preforms | 43, 42, 44, 38 |
| 50g-pj-jar-39mm-pj-closure | 70, 71, 72 |
| 100cc-hdpe-jar-white-cap | 58 |
| 10ml-measuring-cup | 61, 62, 63, 64, 65 |
| plastic-spoons | 40, 41, 39, 37 |
| plastic-forks | 37 |
| plastic-knives | 37 |

The other 16 catalogue records retain their current approved photos: 15ml bottle, 50gm spice jar, 500gm screw jar, 1150cc jar, black screw jar, 1kg takeaway lid, nine standalone closure products and the natural plug.

## Standalone artwork and placements

All artwork is transparent WebP. No words, navigation, backgrounds, glows or artificial shadows are embedded.

| File | Source photos | Where it appears |
|---|---|---|
| `public/assets/hero-products-v3.webp` and `-900w.webp` | IDs 4, 6, 26, 38, 50 | Home hero, desktop and mobile |
| `public/assets/products-hero-composition.webp` and `-900w.webp` | IDs 29, 38, 40, 50, 56 | Our Products hero, desktop and mobile |
| `public/assets/category-bottles.webp` | IDs 4, 50, 75 | Bottles category hero and Explore tile |
| `public/assets/category-jerrycans.webp` | IDs 6, 17, 29 | Jerrycans category hero and Explore tile |
| `public/assets/category-jars-containers.webp` | IDs 18, 26, 56 | Jars & Containers category hero and Explore tile |
| `public/assets/category-closures.webp` | Existing standalone black Bericap, red ratchet and white 39mm Bericap photos | Caps & Closures category hero and Explore tile |
| `public/assets/category-pet-preforms.webp` | ID 38 | PET Preforms category hero and Explore tile |
| `public/assets/category-food-service.webp` | IDs 20, 25, 31 | Takeaway Containers & Lids category hero and Explore tile |
| `public/assets/category-cutlery.webp` | IDs 37, 39, 40 | Cutlery category hero and Explore tile |
| `public/assets/category-accessories.webp` | IDs 61, 64 and the existing natural plug photo | Packaging Accessories category hero and Explore tile |
| `public/assets/showcase-pharma.webp` and `-820w.webp` | IDs 56, 70, 75 | Pharmaceutical showcase on Home and Industries |
| `public/assets/showcase-food.webp` and `-820w.webp` | IDs 18, 25, 38 | Food & Beverage showcase on Home and Industries |
| `public/assets/showcase-cosmetics.webp` and `-820w.webp` | IDs 12, 15, 16 | Cosmetics showcase on Home and Industries |
| `public/assets/showcase-agrovet.webp` and `-820w.webp` | IDs 2, 3, 6, 9 | Agrovet showcase on Home and Industries |
| `public/assets/showcase-industrial.webp` and `-820w.webp` | IDs 5, 9, 49, 52 | Industrial & Allied showcase on Home and Industries |

`public/assets/showcase-automotive.webp` and its responsive copy are unchanged.

## Photos needing a product match confirmed

These six photos were not assigned to a product. Their current catalogue photos remain unchanged.

| ID | File | Reason |
|---|---|---|
| 11 | `cosmetics/11-dsc0940500mlliquid.webp` | White uncapped 500ml liquid bottle; exact closure and listing are not established. |
| 24 | `food-and-beverage/24-100g-tall-spice-jar-with-red-cap.webp` | Tall 100g spice-jar shape differs from the matched 100g listing; no separate tall listing exists. |
| 55 | `pharma/55-dsc0869.webp` | Small white screw jar; capacity and exact model are not established. |
| 59 | `pharma/59-100g-short-spice-jar-with-withscrew-cap.webp` | Short 100g jar with a white screw cap differs from the listed red-cap model. |
| 66 | `pharma/66-300cc-jar-with-white-cap-in-white-background.webp` | No 300cc jar listing exists. |
| 67 | `pharma/67-300cc-jar-with-white-cap.webp` | No 300cc jar listing exists. |

## Duplicate views not separately assigned   	

Exact duplicate groups reuse the first ID: 5/45, 6/46, 7/47, 9/53, 13/60, 15/48, 17/33, 30/69, 34/54 and 36/74. ID 22 is another view of the preform trio already supplied by ID 38 and is not needed separately. These do not need product-confirmation decisions.

## Changed source files

- `src/data/refined-images.ts`: manifest-backed product gallery assignments, descriptive labels and category artwork map.
- `src/data/products.ts`: applies the shared image map without changing product records, specifications, categories or URLs.
- `src/components/site/Layout.tsx`: optional artwork support in the existing page hero.
- `src/routes/products.$category.index.tsx`: category hero artwork and preload.
- `src/routes/products.index.tsx`: Explore-by-category artwork and revised Products hero alt text.
- `src/components/site/MouldHero.tsx`: revised Home hero alt text.
- `src/components/site/IndustrySelector.tsx`: descriptive showcase alt text and corrected intrinsic width descriptor.
- `public/products/refined/**/*-640w.webp`: responsive copies of all 75 supplied photos; originals are untouched.

## Closure naming note for WordPress

Some supplied jerrycan filenames use Bericap/ratchet differently from the existing listing titles. Their refined photos are the same product views already used by those listings, so the imagery was updated while all catalogue wording and specifications were preserved. Confirm naming separately for IDs 6/7/8 (1L ratchet listing), 10 (5L black Bericap listing) and 35 (5L white old-handle ratchet listing).

## Validation

- Production build and TypeScript checks: passed.
- All 49 product pages and all eight category heroes loaded successfully.
- All 174 original, responsive and standalone artwork URLs returned successfully.
- Catalogue cards, Quick View, galleries, related products and combined Pharmaceutical + Bottles filtering were exercised; the combined filter showed five matching bottles.
- Representative Home, Products, category, product gallery, Quick View and Industries views were checked on desktop and mobile. No broken images, console errors, horizontal overflow or cropped products were found.
