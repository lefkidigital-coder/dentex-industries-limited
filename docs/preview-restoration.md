# Preview-only appearance and structure restoration

## Original asset sources

Restored exact binary bytes from Git commit `8efe3e0d228b3d54a8b8e8c7826fdc10b4c84c22`, not regenerated or recompressed:

- `public/assets/hero-products-v3.webp` and `hero-products-v3-900w.webp`: Home desktop and mobile/tablet artwork.
- `public/assets/products-hero-composition.webp` and `products-hero-composition-900w.webp`: Products desktop and mobile/tablet artwork.
- `public/assets/showcase-{pharma,food,cosmetics,agrovet,industrial}.webp` and their `-820w.webp` copies: shared Home and Industries showcases.
- Both Automotive showcase files already matched the original commit, so they were left untouched.

All 16 hero/showcase files match the reference commit byte-for-byte. Header, global palette, Montserrat font definitions, hero containers and industry showcase layout already matched the reference; these were not redesigned. Image alt text and showcase width descriptors were restored to match the original artwork. Approved category artwork remains unchanged.

## Concrete changes

- Reduced Products Explore section padding from 80px to 48px on desktop and 48px to 32px on phones.
- Used a compact Products quote CTA: 40px desktop/tablet and 32px phone padding instead of 80px/48px.
- Shared footer padding is now 40px desktop/tablet and 32px phone, previously 64px/48px; tablet footer uses two columns and desktop four.
- Removed all three placeholder footer social icons. No verified official social URLs were present in project content; none were invented.
- Clamped scroll reveal starts to the document end and extended their active range to the scroll maximum, preventing skipped triggers on immediate bottom jumps. Original subtle animation remains.
- Home core-service Learn More links now explicitly select Pharmaceutical, Food & Beverage and Industrial & Allied respectively, clearing any previous category selection.
- Industries related products now use actual explicit industry assignments, with available categories rotated for a representative selection. Automotive shows only its mapped battery-acid bottle and 3L jerrycan.
- This checkout started with 49 listings, not 50, and neither a 300cc jar record nor More jar styles section existed in current source or searchable Git history. Added the explicitly requested 300cc jar with supplied refined manifest IDs 66 and 67; unconfirmed technical fields remain Available on request and no industry was inferred.
- Restored More jar styles on Jars & Containers using existing supplied manifest IDs 24, 55 and 59, the three unassigned supplementary jar styles. They are photos only, not new catalogue records or invented specifications.
- Preserved every pre-existing catalogue record, gallery, category image and industry assignment; added the 300cc jar URL to the sitemap.
- Added small catalogue/sector regression tests and missing standard social-sharing metadata on content routes; visible page text is unchanged apart from the missing requested jar content.

## Validation

- 12 catalogue/industry regression tests passed using `bun test src/data/catalogue.test.ts`.
- Automated preview compilation/type checks: latest recorded result `build OK` (5 December 2026). No separate manual production build was run; this environment performs builds automatically.
- 50 unique catalogue products, eight categories and six industry filters.
- All 50 product detail URLs and all 100 unique active catalogue/gallery image URLs, plus the three supplemental jar URLs, returned HTTP 200 with valid image content types where relevant (153 requests).
- Browser checks at 390×844, 768×1024 and 2048×1110: Home, Products, Industries and Jars & Containers; no horizontal overflow, broken visible photos or browser runtime errors.
- Every restored showcase image was inspected at all three viewport sizes; images use contain-fit and show complete products.
- Tested six industry-only selections, all eight category-only selections, six combined industry/Bottles selections, switching and resetting both filters. Displayed products matched the expected AND-filtered catalogue exactly.
- Tested all six Industries related-product selections against the explicit mappings.
- Tested both 300cc jar gallery views, its Quick View, and real Request a Quote navigation; Contact read back the correct 300cc Jar selection. Also verified enquiry prefill for the existing 120ml long-neck bottle and 50 product options in Contact.
- Tested mobile/tablet menu opening, closing and scroll locking.
- Tested Products bottom scroll and actual footer/Home/Products route transitions. CTA stayed visible, transitions cleared and no pin spacers existed.
- At 2048×1110: desktop quote CTA reduced from 326px to 246px, footer from 469px to 405px, with zero structural gap between CTA and footer. Footer content begins after 40px padding, not a 470px blank blue area.

## Limitations and boundaries

- The reported entirely empty 470px blue band was not reproduced in the initial direct-load screenshot; the 469px region contained the actual footer. Excess cumulative section padding was confirmed and reduced, and reveal-trigger skipping during bottom jumps was addressed and tested. No nonexistent pinning or spacer was removed.
- The supplied commit was the visual reference. The live WordPress installation/version was not accessed or modified; byte-for-byte equivalence to its rendered pages is not claimed.
- Supplementary jar photo IDs 24/55/59 were chosen from the three unassigned supplied jar styles because the previous section is absent from this checkout/history. Their exact former ordering cannot be verified.
- Additional 300cc jar specifications and industry suitability remain unconfirmed. It is visible under All Products and Jars & Containers without an invented sector assignment.
- Enquiry prefill was tested; message sending was not changed or claimed to work.
- No publish action was taken and WordPress was untouched.