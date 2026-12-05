import { createFileRoute, notFound } from "@tanstack/react-router";
import { Layout, PageHero, Reveal } from "@/components/site/Layout";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { ProductGrid } from "@/components/site/ProductCard";
import { QuoteCta } from "@/components/site/QuoteCta";
import { getCategory, productsByCategory, type CategorySlug } from "@/data/products";
import { CATEGORY_ART, MORE_JAR_STYLES } from "@/data/refined-images";

export const Route = createFileRoute("/products/$category/")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Category not found | Dentex Industries Ltd" }, { name: "robots", content: "noindex" }] };
    }
    const t = `${loaderData.category.title} | Dentex Industries Ltd`;
    return {
      links: [
        { rel: "preload", as: "image", href: CATEGORY_ART[loaderData.category.slug].url, fetchPriority: "high" },
      ],
      meta: [
        { title: t },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "description", content: loaderData.category.metaDescription },
        { property: "og:title", content: t },
        { property: "og:description", content: loaderData.category.metaDescription },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const products = productsByCategory(category.slug as CategorySlug);
  const art = CATEGORY_ART[category.slug];

  return (
    <Layout>
      <PageHero eyebrow={category.name} title={category.title} subtitle={category.intro} image={art.url} imageAlt={art.alt} />

      <section className="pt-8 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Products", to: "/products" },
              { label: category.name },
            ]}
          />
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                {category.name} range
              </h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{category.intro}</p>
            </div>
          </Reveal>
          <div className="mt-8 sm:mt-10">
            <ProductGrid products={products} />
          </div>
        </div>
      </section>

      {category.slug === "jars-containers" && (
        <section className="bg-tech-grey py-8 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-primary">More jar styles</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {MORE_JAR_STYLES.map((image) => (
                <div key={image.url} className="product-stage aspect-square rounded-2xl p-7 sm:p-9">
                  <img src={image.url} alt={image.label} loading="lazy" decoding="async" className="h-full w-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <QuoteCta
        title={`Need ${category.name.toLowerCase()} packaging?`}
        subtitle="Send us your specification and we'll come back with a quote, or message our team on WhatsApp."
      />
    </Layout>
  );
}
