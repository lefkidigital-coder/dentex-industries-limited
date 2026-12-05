import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  IconPharma,
  IconFoodBeverage,
  IconCosmetics,
  IconAutomotive,
  IconAgrochemical,
  IconIndustrial,
} from "@/components/site/DentexIcons";
import { Layout, Reveal } from "@/components/site/Layout";
import { InspectionHero } from "@/components/site/InspectionHero";
import { IndustrySelector, type IndustrySelectorKey } from "@/components/site/IndustrySelector";
import { Button } from "@/components/ui/button";
import employee from "@/assets/industries-employee.webp.asset.json";
import { ProductGrid } from "@/components/site/ProductCard";
import { QuoteCta } from "@/components/site/QuoteCta";
import { PRODUCTS, type CategorySlug } from "@/data/products";
import { industryLabel, industryRelatedProducts } from "@/data/industries";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve | Dentex Industries Ltd" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "description", content: "Rigid plastic packaging for pharmaceutical, food & beverage, cosmetics, automotive, agrovet and industrial customers across East Africa." },
      { property: "og:title", content: "Industries Served | Dentex Industries Ltd" },
      { property: "og:description", content: "Packaging built for pharmaceutical, food & beverage, cosmetics, automotive, agrovet and industrial applications." },
    ],
  }),
  component: Industries,
});

const INDUSTRIES: { icon: typeof IconPharma; label: string; blurb: string; category: CategorySlug }[] = [
  { icon: IconPharma, label: industryLabel("pharma"), blurb: "Rigid containers and closures for pharmaceutical manufacturers and packers.", category: "bottles" },
  { icon: IconFoodBeverage, label: "Food & Beverage", blurb: "Packaging for food processors, beverage bottlers and food service customers.", category: "food-service" },
  { icon: IconCosmetics, label: "Cosmetics", blurb: "Containers and closures for personal care and cosmetic products.", category: "jars-containers" },
  { icon: IconAutomotive, label: "Automotive", blurb: "Packaging for lubricants, additives and automotive care products.", category: "jerrycans" },
  { icon: IconAgrochemical, label: industryLabel("agrochemical"), blurb: "Containers and closures for agricultural and veterinary products.", category: "jerrycans" },
  { icon: IconIndustrial, label: "Industrial & Allied", blurb: "Heavy-duty containers and bespoke mouldings for industrial and allied sectors.", category: "jerrycans" },

];

function Industries() {
  const [active, setActive] = useState<IndustrySelectorKey>("pharma");
  return (
    <Layout>
      <InspectionHero image={employee.url} alt="Dentex technician inspecting a plastic container on the manufacturing line"
        eyebrow="Industries Served"
        title="Packaging built around the industry it serves."
        subtitle="Each sector we supply carries its own requirements, from pharmaceutical-grade tolerances to freezer-safe food packaging."
      >
        <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-primary-foreground/80">
          {INDUSTRIES.map((ind) => <span key={ind.label} className="flex items-center gap-2"><ind.icon className="h-4 w-4" />{ind.label}</span>)}
        </div>
        <Button asChild variant="link" className="mt-6 h-auto p-0 text-primary-foreground whitespace-normal text-left"><a href="#industries-served">Explore the industries we serve ↓</a></Button>
      </InspectionHero>

      <IndustrySelector active={active} onChange={setActive} />

      {/* Related products */}
      <section className={`industry-section tint-${active} py-12 sm:py-20`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Related Products</p>
              <h2 data-lines className="mt-3 text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">A selection from our range</h2>
            </div>
          </Reveal>
          <div className="mt-10">
            <ProductGrid products={industryRelatedProducts(PRODUCTS, active)} />
          </div>
        </div>
      </section>

      {/* Manufacturing capability */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl border border-border/60 bg-card p-6 sm:p-12 shadow-sm">
              <h2 data-lines className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">Our manufacturing capability</h2>
              <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">
                Injection- and blow-moulded rigid plastic packaging produced in Nairobi by a team of 70+, under
                controlled production processes with material preparation and product inspection on every run.
                Talk to us about tooling, materials and production volumes.
              </p>
              <Link
                to="/quality"
                className="mould-press mt-8 inline-flex items-center gap-2 rounded-md border-2 border-primary px-6 py-3 text-base font-semibold text-primary"
              >
                Quality &amp; Innovation <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <QuoteCta />
    </Layout>
  );
}
