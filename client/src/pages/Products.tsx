import { Phone, ArrowRight, Layers, Mountain, Landmark, Stamp, Palette, Droplets } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import TrustBar from "@/components/TrustBar";
import FinancingBanner from "@/components/FinancingBanner";
import logoImage from "@assets/rcc-logo_1772650162043.webp";

const productCategories = [
  {
    title: "Masonry Brick Supply",
    description: "Browse our full catalog of premium bricks from Glen-Gery, Brickcraft, County Materials, Pine Hall, and other top manufacturers. Hundreds of colors, textures, and finishes for any residential or commercial project.",
    href: "/masonry-supply",
    icon: Layers,
    features: ["500+ brick styles", "Top manufacturers", "Color matching", "Residential & commercial"],
  },
  {
    title: "Manufactured Stone",
    description: "Lightweight, affordable manufactured stone veneer from Cultured Stone, Dutch Quality, Eldorado, and more. Achieve the look of natural stone at a fraction of the weight and cost.",
    href: "/manufactured-stone",
    icon: Landmark,
    features: ["Multiple collections", "Leading brands", "Interior & exterior", "Easy installation"],
  },
  {
    title: "Natural Stone",
    description: "Authentic natural stone sourced from trusted quarries — limestone, fieldstone, bluestone, flagstone, and more. Timeless beauty and unmatched durability for premium projects.",
    href: "/natural-stone",
    icon: Mountain,
    features: ["Quarry-direct sourcing", "Limestone & fieldstone", "Custom cuts available", "100+ year lifespan"],
  },
  {
    title: "Stamped Concrete Patterns",
    description: "Browse 31 professional stamp patterns — ashlar slate, cobblestone, flagstone, wood plank, and brick textures. Replicate the look of premium materials at a fraction of the cost.",
    href: "/stamped-concrete-patterns",
    icon: Stamp,
    features: ["31 stamp designs", "6 pattern categories", "Custom color options", "Patios, driveways & more"],
  },
  {
    title: "Concrete Stains & Finishes",
    description: "Browse 24 concrete stain colors — warm tans, rich browns, modern grays, bold reds, and earthy sage. Professional color finishes for stamped, poured, and decorative concrete.",
    href: "/concrete-stains",
    icon: Palette,
    features: ["24 stain colors", "5 color families", "Interior & exterior", "UV & wear resistant"],
  },
  {
    title: "Mortar Colors",
    description: "Browse 24 standard mortar colors for brick, block, and stone masonry — classic grays, warm buffs, rich browns, distinctive reds and roses. Perfect mortar color matching for new construction and repairs.",
    href: "/mortar-colors",
    icon: Droplets,
    features: ["24 standard colors", "5 color families", "Color matching", "New builds & repairs"],
  },
];

export default function Products() {
  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO
        title="Masonry & Stone Products"
        description="Masonry & concrete products in McHenry & Lake County, IL — bricks, manufactured stone, natural stone, stamped patterns, stains & mortar colors from top brands. Call (224) 441-5284."
        canonical="/products"
      />


      <section className="relative py-20 md:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Crect x='0' y='0' width='30' height='30'/%3E%3Crect x='30' y='30' width='30' height='30'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        </div>
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 uppercase tracking-wide">
            <Layers className="h-4 w-4" /> Premium Materials
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 font-heading leading-tight" data-testid="text-page-title">
            Masonry & Stone Products
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed" data-testid="text-page-description">
            Browse our curated selection of premium brick, stone, stamped concrete patterns, concrete stains, and mortar colors from industry-leading manufacturers. We supply and install — one contractor, start to finish.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-lg px-8 h-16 shadow-[0_0_40px_-10px_rgba(158,27,34,0.7)]" asChild>
              <a href="tel:224-441-5284" data-testid="btn-hero-call">
                <Phone className="mr-3 h-6 w-6" />
                (224) 441-5284
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-bold text-lg px-8 h-16" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-hero-estimate">
                Request Free Estimate
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 font-heading" data-testid="text-categories-heading">
              Our Product Categories
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              We partner with top manufacturers to bring you the widest selection of masonry and stone materials in McHenry and Lake County.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.href} href={category.href}>
                  <div className="group bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 cursor-pointer h-full flex flex-col" data-testid={`card-product-${category.href.slice(1)}`}>
                    <div className="bg-primary/10 text-primary p-4 rounded-xl w-fit mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-black text-foreground mb-4 font-heading group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed mb-6 flex-1">
                      {category.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {category.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center gap-2 text-primary font-bold group-hover:gap-3 transition-all">
                      Browse Catalog <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 font-heading">
                Supply + Installation,<br />One Contractor
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Unlike big-box stores where you buy materials and then hire a separate contractor, RCC handles everything — material selection, sourcing, delivery, and expert installation. One point of contact, zero hassle.
              </p>
              <ul className="space-y-4">
                {[
                  "Expert material selection guidance for your specific project",
                  "Direct manufacturer relationships for premium material access",
                  "Professional installation by our experienced crew",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700">
                    <span className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 font-bold text-sm">{i + 1}</span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <h3 className="text-xl font-black text-foreground mb-4 font-heading">Brands We Carry</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Glen-Gery", "Brickcraft", "County Materials", "Pine Hall Brick",
                  "Cultured Stone", "Dutch Quality", "Eldorado Stone", "Coronado Stone",
                  "Fond du Lac", "Buechel Stone", "Hedberg", "Eden Stone",
                ].map((brand) => (
                  <div key={brand} className="py-2 px-3 bg-slate-50 rounded-lg text-sm font-medium text-slate-700 text-center">
                    {brand}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6 font-heading" data-testid="text-cta-heading">
            Ready to Choose Your Materials?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Call us for a free consultation. We'll help you select the perfect materials and provide a detailed estimate for your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-lg px-8 h-16 shadow-xl" asChild>
              <a href="tel:224-441-5284" data-testid="btn-cta-call">
                <Phone className="mr-3 h-6 w-6" />
                (224) 441-5284
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold text-lg px-8 h-16" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-cta-estimate">
                Request Free Estimate
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <FinancingBanner />
      <ProudlyServingSection serviceName="Masonry Products" />

      <Footer />
    </div>
  );
}
