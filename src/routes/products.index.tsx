import { useEffect, useLayoutEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { INDUSTRY_OPTIONS, isIndustryKey, productIndustries } from "@/data/industries";
import { ArrowRight, Container, LayoutGrid, Milk, Package, TestTube, UtensilsCrossed } from "lucide-react";
import { Layout, Reveal } from "@/components/site/Layout";
import { useEntrance } from "@/hooks/use-gsap";
import { captureGrid, flipGrid, isInitialMobileLoad, reducedMotion, riseIn, whenPageVisible } from "@/motion/core";
import { ProductCard } from "@/components/site/ProductCard";
import { QuoteCta } from "@/components/site/QuoteCta";
import { CATEGORIES, PRODUCTS, type CategorySlug } from "@/data/products";
import { CATEGORY_ART } from "@/data/refined-images";
import heroComposition from "@/assets/products-hero-composition.webp.asset.json";

// Phones and tablets use the existing 900px composition; only 3x screens, where
// 900px would be upscaled, step up to the 1447px original. Desktops pick by density.
const HERO_MOBILE = "/assets/products-hero-composition-900w.webp";
const HERO_MOBILE_MEDIA = "(max-width: 1023.98px)";
const HERO_DESKTOP_MEDIA = "(min-width: 1024px)";
const HERO_SRCSET = `${HERO_MOBILE} 900w, ${heroComposition.url} 1447w`;
const HERO_SIZES = "560px";
// The image is full width but capped at 380px tall; at 4:3 that is at most ~505px wide.
const HERO_MOBILE_SIZES = "min(calc(100vw - 16px), 505px)";

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>): { industry?: string; category?: string } => ({
    industry: typeof search.industry === "string" && isIndustryKey(search.industry) ? search.industry : "all",
    category: typeof search.category === "string" && CATEGORIES.some((category) => category.slug === search.category) ? search.category : "All",
  }),
  head: () => ({
    links: [
      { rel: "preload", as: "image", imageSrcSet: HERO_SRCSET, imageSizes: HERO_MOBILE_SIZES, media: HERO_MOBILE_MEDIA, fetchPriority: "high" },
      { rel: "preload", as: "image", imageSrcSet: HERO_SRCSET, imageSizes: HERO_SIZES, media: HERO_DESKTOP_MEDIA, fetchPriority: "high" },
    ],
    meta: [
      { title: "Our Products | Dentex Industries Ltd" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "description",
        content:
          "Explore Dentex bottles, jerrycans, jars, closures and other packaging solutions manufactured for a wide range of applications.",
      },
      { property: "og:title", content: "Rigid Plastic Packaging Built for Your Business | Dentex" },
      {
        property: "og:description",
        content:
          "Explore Dentex bottles, jerrycans, jars, closures and other packaging solutions manufactured for a wide range of applications.",
      },
    ],
  }),
  component: Products,
});

type Filter = "All" | CategorySlug;

const FILTER_ICONS: Record<Filter, typeof LayoutGrid> = {
  All: LayoutGrid,
  closures: Package,
  bottles: Milk,
  jerrycans: Container,
  "jars-containers": Package,
  "food-service": UtensilsCrossed,
  cutlery: UtensilsCrossed,
  "pet-preforms": TestTube,
  accessories: Package,
};

const FILTERS: Filter[] = ["All", ...CATEGORIES.map((c) => c.slug)];

function filterLabel(f: Filter) {
  return f === "All" ? "All Products" : CATEGORIES.find((c) => c.slug === f)?.name ?? f;
}

function Products() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const filter = FILTERS.find((value) => value === search.category) ?? "All";
  const selectedIndustry = search.industry ?? "all";
  const industry = isIndustryKey(selectedIndustry) ? selectedIndustry : "all";
  const list = PRODUCTS.filter((p) => (filter === "All" || p.category === filter) && (industry === "all" || productIndustries(p).includes(industry)));

  const heroRef = useEntrance<HTMLDivElement>(["[data-anim='eyebrow']", "[data-anim='title']", "[data-anim='sub']", "[data-anim='image']"]);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const flipState = useRef<ReturnType<typeof captureGrid>>(null);

  // Remember card positions just before a filter changes the grid.
  const setFilter = (search: { industry?: string; category?: string }) => {
    flipState.current = captureGrid(gridRef.current);
    navigate({ search: (prev) => ({ ...prev, ...search }), resetScroll: false });
  };

  // After the grid re-renders, cards glide from where they were.
  useLayoutEffect(() => {
    flipGrid(gridRef.current, flipState.current);
    flipState.current = null;
  }, [filter, industry]);

  // Cards already on screen rise in once when the page opens.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion() || isInitialMobileLoad()) return;
    return whenPageVisible(() => {
      const onScreen = Array.from(grid.children).filter((c) => c.getBoundingClientRect().top < window.innerHeight);
      riseIn(onScreen, { delay: 0.25 });
    });
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-deep text-primary-foreground">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 25%, rgba(137,23,40,0.45), transparent 42%), radial-gradient(circle at 78% 60%, rgba(255,255,255,0.16), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div ref={heroRef} className="grid items-center gap-6 lg:grid-cols-2 lg:gap-8">
            <div>
              <p data-anim="eyebrow" className="text-sm font-semibold uppercase tracking-[0.2em] accent-underline">Our Products</p>
              <h1 data-anim="title" className="mt-5 text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06]">
                Rigid Plastic Packaging Built for Your Business.
              </h1>
              <p data-anim="sub" className="mt-5 text-base sm:text-lg text-primary-foreground/85 max-w-xl leading-relaxed">
                Explore Dentex bottles, jerrycans, jars, closures and other packaging solutions manufactured for a wide
                range of applications.
              </p>
            </div>

            <div data-anim="image" className="-mx-2 sm:mx-0">
              <picture className="contents">
                <source media={HERO_MOBILE_MEDIA} srcSet={HERO_SRCSET} sizes={HERO_MOBILE_SIZES} />
                <img
                  src={heroComposition.url}
                  srcSet={HERO_SRCSET}
                  sizes={HERO_SIZES}
                  width={1447}
                  height={1087}
                  fetchPriority="high"
                  alt="Dentex packaging range with a clear jerrycan, large screw jar, round bottle, PET preforms and white spoons"
                  className="mx-auto w-full max-w-[560px] h-[min(52svh,380px)] sm:h-[400px] lg:h-[440px] object-contain"
                />
              </picture>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
      </section>

      {/* Filters + grid */}
      <section className={`industry-section py-10 sm:py-14 ${industry === "all" ? "" : `tint-${industry}`}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">Industry</p>
          <div className="mb-5 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]" aria-label="Industry filters">
            {[{ key: "all", label: "All Industries" }, ...INDUSTRY_OPTIONS].map((option) => (
              <Button key={option.key} variant="ghost" aria-pressed={industry === option.key} onClick={() => setFilter({ industry: option.key })}
                className={`h-auto shrink-0 rounded-full px-4 py-2.5 font-semibold ${industry === option.key ? "bg-accent text-accent-foreground hover:bg-accent/90" : "bg-card text-primary border border-border"}`}>{option.label}</Button>
            ))}
          </div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">Product category</p>
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex min-w-max items-center gap-2 rounded-2xl border border-border/60 bg-card p-2 lg:min-w-0 lg:flex-wrap">
              {FILTERS.map((f) => {
                const Icon = FILTER_ICONS[f];
                const active = filter === f;
                return (
                  <Button variant="ghost"
                    key={f}
                    type="button"
                    onClick={() => setFilter({ category: f })}
                    aria-pressed={active}
                    className={`mould-press h-auto inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                      active
                        ? "bg-accent text-accent-foreground shadow-md"
                        : "text-primary hover:bg-secondary hover:text-accent"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {filterLabel(f)}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Filter changes must remove non-matching cards immediately; the remaining cards glide into place. */}
          <div ref={gridRef} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Filtered products">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} animated={false} />
            ))}
          </div>

          {list.length === 0 && (
            <p className="mt-10 text-center text-muted-foreground">
              No products match these filters. Try All Industries or All Products, or contact us to confirm the application.
            </p>
          )}
        </div>
      </section>

      {/* Category shortcuts */}
      <section className="bg-tech-grey py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Categories</p>
              <h2 data-lines className="mt-3 text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">Explore by category</h2>
            </div>
          </Reveal>
          <div className="mt-8 sm:mt-10 grid gap-6 md:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.1}>
                <Link
                  to="/products/$category"
                  params={{ category: c.slug }}
                   className="mould-press block h-full bg-card border border-border/60 rounded-2xl p-6 sm:p-8 hover:shadow-xl hover:border-accent/40"
                >
                  <div className="product-stage mb-6 h-40 overflow-hidden rounded-xl p-3">
                    <img
                      src={CATEGORY_ART[c.slug].url}
                      alt={CATEGORY_ART[c.slug].alt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-primary">{c.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{c.intro}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    View Range <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuoteCta />
    </Layout>
  );
}
