import manifest from "../../public/products/refined/manifest.json";
import type { CategorySlug } from "./products";

type ImageView = { url: string; label: string };
type ProductImages = {
  main: string;
  alternates: string[];
  details: string[];
  labels: string[];
};

/** Resolve IDs against the supplied manifest so paths and filenames stay exact. */
function v(id: number, label: string): ImageView {
  const item = manifest.images.find((image) => image.id === id);
  if (!item) throw new Error(`Refined product image ${id} is missing from the manifest`);
  return { url: `/${item.path.replace(/^public\//, "")}`, label };
}

function gallery(main: ImageView, ...alternates: ImageView[]): ProductImages {
  return {
    main: main.url,
    alternates: alternates.map((image) => image.url),
    details: [],
    labels: [main, ...alternates].map((image) => image.label),
  };
}

/**
 * Confirmed visual matches only. Applying this map in products.ts updates cards,
 * category grids, Quick View, detail galleries and related products together.
 */
export const REFINED_PRODUCT_IMAGES: Record<string, ProductImages> = {
  "300cc-jar": gallery(
    v(66, "300cc jar with white cap, main view"),
    v(67, "300cc jar with white cap, alternative view"),
  ),
  "1l-jerrycan-ratchet-cap": gallery(
    v(6, "Black 1L jerrycan with red cap"),
    v(7, "Green 1L jerrycan with green cap"),
    v(8, "White 1L jerrycan with white cap"),
  ),
  "1l-jerrycan-clear-bericap": gallery(v(14, "Clear 1L jerrycan with white Bericap")),
  "2l-jerrycan-ratchet-cap": gallery(
    v(27, "Clear 2L jerrycan with white ratchet cap"),
    v(28, "Clear 2L jerrycan, alternative view"),
  ),
  "3-5l-clear-jerrycan": gallery(v(29, "Clear side-handle jerrycan with white Bericap")),
  "3l-jerrycan-bericap": gallery(
    v(52, "Black 3L side-handle jerrycan with white Bericap"),
    v(29, "Clear 3L side-handle jerrycan with white Bericap"),
  ),
  "5l-black-jerrycan-bericap": gallery(v(10, "Black 5L jerrycan with white cap")),
  "5l-jerrycan-new-handle-bericap": gallery(
    v(17, "Clear 5L new-handle jerrycan with white Bericap"),
    v(34, "Clear 5L new-handle jerrycan, alternative view"),
  ),
  "5l-jerrycan-old-handle-ratchet-cap": gallery(v(32, "Clear 5L old-handle jerrycan with pink ratchet cap")),
  "5l-white-jerrycan-old-handle-ratchet-cap": gallery(v(35, "White 5L old-handle jerrycan with green cap")),
  "30ml-bottle-clear-bericap-9g": gallery(v(68, "Clear 30ml HDPE bottle")),
  "60ml-old-type-bericap-12g": gallery(
    v(75, "60ml HDPE bottle with red Bericap"),
    v(73, "60ml old-type bottle, uncapped view"),
  ),
  "100ml-old-type-bericap-16g": gallery(v(13, "100ml old-type bottle, uncapped view")),
  "100ml-new-type-bottle-bericap-16g": gallery(v(12, "White 100ml new-type bottle, uncapped view")),
  "1l-white-battery-acid-bottle-bericap-50g": gallery(v(5, "White 1L battery acid bottle")),
  "120ml-long-neck-bottle": gallery(
    v(3, "White 120ml long-neck bottle with yellow cap"),
    v(2, "Orange 120ml long-neck bottle with green cap"),
    v(1, "Clear 120ml long-neck bottle with blue cap"),
    v(4, "Three 120ml long-neck bottle colour variants"),
  ),
  "200ml-round-bottle-bericap": gallery(
    v(50, "White 200ml round bottle with white Bericap"),
    v(51, "Natural 200ml round bottle, uncapped view"),
    v(49, "Black 200ml round bottle, uncapped view"),
  ),
  "500ml-bottle-bericap": gallery(v(16, "Clear 500ml HDPE bottle, uncapped view")),
  "500ml-bottle-ratchet-cap": gallery(v(9, "White 500ml bottle with ratchet closure neck")),
  "100gm-spice-jar": gallery(v(23, "100g HDPE spice jar with red screw cap")),
  "250gm-screw-jar": gallery(v(26, "White 250g screw jar with green cap")),
  "500cc-jar-white-45g": gallery(v(30, "White 500cc jar with screw lid")),
  "600cc-jar": gallery(v(36, "White 600cc jar with white screw cap")),
  "800-screw-jar": gallery(v(19, "800 screw jar with green lid")),
  "1000cc-jar": gallery(
    v(56, "White 1000cc jar with white screw cap"),
    v(57, "White 1000cc jar, alternative view"),
  ),
  "1kg-screw-jar": gallery(v(18, "1kg screw jar with red lid")),
  "white-round-takeaway-container": gallery(
    v(20, "White round takeaway container with fitted lid"),
    v(21, "Round takeaway container with blue lid"),
    v(25, "1kg takeaway container with blue lid"),
    v(31, "500g takeaway container with fitted lid"),
  ),
  "pet-preforms": gallery(
    v(43, "Clear PET preform"),
    v(42, "Blue PET preform"),
    v(44, "Clear PET preform, alternative view"),
    v(38, "Blue, clear and black PET preforms"),
  ),
  "50g-pj-jar-39mm-pj-closure": gallery(
    v(70, "Clear 50g PJ jar with red 39mm PJ cap"),
    v(71, "White 50g PJ jar with white 39mm PJ cap"),
    v(72, "White 50g PJ jar, alternative view"),
  ),
  "100cc-hdpe-jar-white-cap": gallery(v(58, "White 100cc HDPE jar with white cap")),
  "10ml-measuring-cup": gallery(
    v(61, "Clear 10ml measuring cup, front view"),
    v(62, "Clear 10ml measuring cup, graduation view"),
    v(63, "Two clear 10ml measuring cups"),
    v(64, "Pair of 10ml measuring cups, alternative view"),
    v(65, "Two 10ml measuring cups with visible graduations"),
  ),
  "plastic-spoons": gallery(
    v(40, "White plastic spoons in a fan arrangement"),
    v(41, "White plastic spoons, alternative arrangement"),
    v(39, "Papaya red plastic spoon"),
    v(37, "White plastic fork, knife and spoon set"),
  ),
  "plastic-forks": gallery(v(37, "White plastic fork shown with matching knife and spoon")),
  "plastic-knives": gallery(v(37, "White plastic knife shown with matching fork and spoon")),
};

/** Supplied jar styles with unconfirmed model details remain outside the catalogue. */
export const MORE_JAR_STYLES = [
  v(24, "Tall spice jar with red cap"),
  v(55, "Small white screw jar"),
  v(59, "Short spice jar with white screw cap"),
];

/** Transparent standalone artwork shared by category heroes and Explore tiles. */
export const CATEGORY_ART: Record<CategorySlug, { url: string; alt: string }> = {
  bottles: {
    url: "/assets/category-bottles.webp",
    alt: "Dentex bottles including 60ml, 120ml long-neck and 200ml round bottles",
  },
  jerrycans: {
    url: "/assets/category-jerrycans.webp",
    alt: "Dentex clear, black and side-handle HDPE jerrycans",
  },
  "jars-containers": {
    url: "/assets/category-jars-containers.webp",
    alt: "Dentex 1000cc, 1kg and 250g jars with screw lids",
  },
  closures: {
    url: "/assets/category-closures.webp",
    alt: "Standalone black Bericap, red ratchet and white 39mm Bericap closures",
  },
  "pet-preforms": {
    url: "/assets/category-pet-preforms.webp",
    alt: "Blue, clear and black Dentex PET preforms",
  },
  "food-service": {
    url: "/assets/category-food-service.webp",
    alt: "Dentex round takeaway containers with white and blue fitted lids",
  },
  cutlery: {
    url: "/assets/category-cutlery.webp",
    alt: "Dentex white plastic forks, knives and spoons with a papaya red spoon",
  },
  accessories: {
    url: "/assets/category-accessories.webp",
    alt: "Dentex natural packaging plugs and clear 10ml measuring cups",
  },
};
