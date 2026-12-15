import { Phone, CheckCircle2, MapPin, Clock, Star, ShieldCheck, HardHat, Hammer, ArrowRight } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import logoImage from "@assets/rcc-logo_1772650162043.webp";

export default function MasonryContractorNearMe() {
  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="Masonry Contractor Near Me | McHenry & Lake County, IL"
        description="Looking for a masonry contractor near you in Northern Illinois? RCC serves McHenry & Lake County with tuckpointing, chimney repair, brick restoration & concrete. Call (224) 441-5284."
        canonical="/masonry-contractor-near-me"
      />



      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-slate-900 text-white">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h1 className="text-4xl md:text-6xl font-black mb-6 font-heading">
              Find a <span className="text-primary">Masonry Contractor</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed">
              RCC Masonry & Concrete is your local expert for residential and commercial masonry restoration in McHenry and Lake County.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-lg px-8 h-16 shadow-xl" asChild>
                <a href="tel:224-441-5284">
                  <Phone className="mr-3 h-6 w-6" />
                  Get a Quote Now
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Q&A Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="mb-16">
              <h2 className="text-3xl font-black text-slate-900 mb-6 font-heading border-l-8 border-primary pl-6">
                What does a professional masonry contractor do?
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                A professional masonry contractor specializes in the construction, repair, and restoration of structures made from individual units such as brick, stone, and concrete block. At RCC Masonry & Concrete, we bridge the gap between traditional craftsmanship and modern structural engineering to ensure your home or business remains safe, dry, and beautiful.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-10">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
                    <Hammer className="text-primary w-5 h-5" /> Restoration
                  </h3>
                  <p className="text-slate-600">Restoring aging mortar (tuckpointing), fixing crumbling chimneys, and repairing lintels to prevent structural collapse.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
                    <ShieldCheck className="text-primary w-5 h-5" /> Protection
                  </h3>
                  <p className="text-slate-600">Foundation crack injection, structural wall stabilization, and professional masonry waterproofing to stop leaks.</p>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-black text-slate-900 mb-6 font-heading border-l-8 border-primary pl-6">
                Our Service Process: Step-by-Step
              </h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-white font-black rounded-full flex items-center justify-center text-xl shadow-lg">1</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">Initial Inspection & Analysis</h3>
                    <p className="text-slate-600 leading-relaxed">We don't just look at the surface. We identify the root cause of the damage—whether it's moisture intrusion, freeze-thaw cycles, or structural settling.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-white font-black rounded-full flex items-center justify-center text-xl shadow-lg">2</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">Surface Preparation</h3>
                    <p className="text-slate-600 leading-relaxed">Proper masonry work requires a clean slate. We remove failing mortar, stabilize loose bricks, and prep the area to ensure a permanent bond for all new materials.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-white font-black rounded-full flex items-center justify-center text-xl shadow-lg">3</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">Precision Installation</h3>
                    <p className="text-slate-600 leading-relaxed">Using color-matched mortar and premium materials, our craftsmen execute the repair. We follow strict structural codes for lintel replacements and foundation fixes.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-white font-black rounded-full flex items-center justify-center text-xl shadow-lg">4</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">Clean-up & Final Inspection</h3>
                    <p className="text-slate-600 leading-relaxed">We leave your property cleaner than we found it. A final walkthrough ensures every joint is sealed and the site is spotless.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl p-10 text-white text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Clock className="w-32 h-32" />
              </div>
              <h2 className="text-3xl font-black mb-4 font-heading">How quickly can I get a quote?</h2>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                We pride ourselves on speed. In most cases, we can provide a preliminary estimate within <span className="text-white font-bold underline decoration-primary">24-48 hours</span> of your initial call or inquiry.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-xl px-10 h-16" asChild>
                <a href="tel:224-441-5284">Call (224) 441-5284</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">Explore Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Services</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">Professional Concrete Services</Link></li>
                <li><Link href="/stone-masonry" className="text-slate-600 hover:text-primary transition-colors">Stone Masonry & Veneer Installation</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/mchenry" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in McHenry, IL</Link></li>
                <li><Link href="/service-area/grayslake" className="text-slate-600 hover:text-primary transition-colors">Concrete & Masonry Services in Grayslake</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Get Started</h3>
              <ul className="space-y-2">
                <li><a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary transition-colors">Get a Free Estimate</a></li>
                <li><Link href="/" className="text-slate-600 hover:text-primary transition-colors">RCC Masonry & Concrete Home</Link></li>
                <li><Link href="/testimonials" className="text-slate-600 hover:text-primary transition-colors">Read Customer Reviews</Link></li>
                <li><Link href="/projects" className="text-slate-600 hover:text-primary transition-colors">View Our Project Portfolio</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <ProudlyServingSection serviceName="Masonry Contractor" />
      <Footer />
    </div>
  );
}
