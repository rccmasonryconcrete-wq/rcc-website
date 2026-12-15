import { Link } from "wouter";
import { Phone, Search } from "lucide-react";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";

const popular = [
  { label: "Masonry services", href: "/masonry-services" },
  { label: "Concrete services", href: "/concrete-services" },
  { label: "Commercial work", href: "/commercial-services" },
  { label: "Learning Center", href: "/learn" },
  { label: "Projects", href: "/projects" },
  { label: "Service area", href: "/service-area" },
];

// data-testid="page-not-found" lets the server send a real 404 status.
export default function NotFound() {
  return (
    <div className="min-h-screen bg-white font-sans" data-testid="page-not-found">
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Find masonry and concrete services from RCC Masonry & Concrete in McHenry & Lake County, IL."
        canonical="/404"
      />
      <section className="container mx-auto px-4 md:px-6 max-w-3xl py-20 text-center">
        <Search className="h-12 w-12 text-primary mx-auto mb-4" />
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 font-heading mb-4">We couldn't find that page</h1>
        <p className="text-lg text-slate-600 mb-8">It may have moved. Try one of these, or give us a call — we're happy to help.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
          {popular.map((p) => (
            <Link key={p.href} href={p.href} className="px-4 py-3 rounded-xl border border-slate-200 font-bold text-slate-800 hover:border-primary hover:text-primary">{p.label}</Link>
          ))}
        </div>
        <a href="tel:224-441-5284" className="inline-flex items-center gap-2 h-12 px-6 rounded-md bg-primary text-white font-bold hover:bg-primary/90">
          <Phone className="h-5 w-5" /> (224) 441-5284
        </a>
      </section>
      <Footer />
    </div>
  );
}
