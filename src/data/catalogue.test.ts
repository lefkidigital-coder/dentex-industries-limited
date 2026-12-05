import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { PRODUCTS, CATEGORIES, getProduct, ON_REQUEST } from "./products";
import { HOME_SERVICE_INDUSTRIES, INDUSTRY_OPTIONS, industryRelatedProducts, productIndustries } from "./industries";
import { MORE_JAR_STYLES } from "./refined-images";

describe("preserved catalogue and sector navigation", () => {
  test("50 unique products remain available", () => {
    assert.equal(PRODUCTS.length, 50);
    assert.equal(new Set(PRODUCTS.map((product) => product.slug)).size, 50);
    assert.equal(CATEGORIES.length, 8);
  });
  test("300cc jar has both supplied views and no invented technical details", () => {
    const jar = getProduct("jars-containers", "300cc-jar");
    assert.ok(jar?.images.main.endsWith("66-300cc-jar-with-white-cap-in-white-background.webp"));
    assert.deepEqual(jar?.images.alternates, ["/products/refined/pharma/67-300cc-jar-with-white-cap.webp"]);
    assert.equal(jar?.specs.weight, ON_REQUEST);
    assert.equal(jar?.specs.material, ON_REQUEST);
  });
  test("the three supplementary jar photos stay outside catalogue listings", () => {
    assert.deepEqual(MORE_JAR_STYLES.map((image) => image.url.split("/").pop()), [
      "24-100g-tall-spice-jar-with-red-cap.webp", "55-dsc0869.webp", "59-100g-short-spice-jar-with-withscrew-cap.webp",
    ]);
  });
  test("Home core services target pharma, food and industrial filters", () => {
    assert.deepEqual(HOME_SERVICE_INDUSTRIES, ["pharma", "food", "industrial"]);
  });
  for (const industry of INDUSTRY_OPTIONS) {
    test(`${industry.label} related products only contain assigned products`, () => {
      const selected = industryRelatedProducts(PRODUCTS, industry.key);
      assert.ok(selected.length > 0);
      assert.ok(selected.every((product) => productIndustries(product).includes(industry.key)));
      assert.ok(selected.length <= 6);
    });
  }
  test("Automotive is restricted to the battery acid bottle and 3L jerrycan", () => {
    assert.deepEqual(industryRelatedProducts(PRODUCTS, "automotive").map((product) => product.slug).sort(), [
      "1l-white-battery-acid-bottle-bericap-50g", "3l-jerrycan-bericap",
    ]);
  });
  test("Pharmaceutical selection includes bottles and jars rather than only jerrycans", () => {
    const categories = industryRelatedProducts(PRODUCTS, "pharma").map((product) => product.category);
    assert.ok(categories.includes("bottles"));
    assert.ok(categories.includes("jars-containers"));
  });
});