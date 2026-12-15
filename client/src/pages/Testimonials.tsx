import { Phone, Star, MapPin, Clock, Mail, ShieldCheck, ChevronRight } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import testimonialImage from "@assets/Screenshot_2026-03-05_at_11.06.43_AM_1772730413169.webp";

const googleReviewUrl = "https://www.google.com/maps/place/RCC+Masonry+%26+Concrete/@42.328919,-88.1972363,17z/data=!3m1!4b1!4m6!3m5!1s0x880fc7ebbf39b2ff:0x8a734f3f0956b2c6!8m2!3d42.328919!4d-88.1972363!16s%2Fg%2F11vx0zcncc?entry=ttu&g_ep=EgoyMDI2MDMwMi4wIKXMDSoASAFQAw%3D%3D";

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="Masonry Reviews in Lakemoor, IL"
        description="5-star masonry & concrete contractor reviews from McHenry & Lake County, IL homeowners. See why RCC is the trusted local pro. Call (224) 441-5284 for a free estimate."
        canonical="/testimonials"
      />


      <section className="relative py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(158,27,34,0.3),transparent_70%)]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 max-w-7xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide uppercase">
            <Star className="h-4 w-4 fill-current" /> 5-Star Rated
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 font-heading" data-testid="text-page-title">
            Client Testimonials
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            With over six years in business and hundreds of completed projects, RCC Masonry & Concrete has earned the trust of homeowners and business owners throughout Northern Illinois. Our consistent 5-star Google ratings reflect our commitment to quality craftsmanship, professional communication, and transparent fixed-scope proposals. From tuckpointing and chimney repair to driveways and commercial concrete work, read what our satisfied clients say about working with us.
          </p>
          <div className="mt-8 flex justify-center items-center gap-2">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />)}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-6 font-heading" data-testid="text-reviews-heading">
              What Our Clients Say
            </h2>
            <p className="text-xl text-slate-600 mb-6">
              Leading 5-star masonry and concrete company on Google. See why homeowners return to RCC when repairing their property.
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="mb-12 flex justify-center">
            <img loading="eager" fetchPriority="high"
              src={testimonialImage}
              alt="5 star client reviews for RCC Masonry & Concrete"
              className="w-full max-w-5xl rounded-xl shadow-xl border border-slate-200"
              data-testid="img-testimonial-screenshot"
            />
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white font-bold" asChild>
              <a href={googleReviewUrl} target="_blank" rel="noreferrer" data-testid="link-google-review">
                Leave Us a Review on Google
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 inline">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-red-800 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6 font-heading" data-testid="text-cta-heading">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Call us today for a free estimate. We'll inspect your property and provide honest recommendations.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-lg px-10 h-16 shadow-xl" asChild>
            <a href="tel:224-441-5284" data-testid="button-call-cta">
              <Phone className="mr-3 h-6 w-6" />
              (224) 441-5284
            </a>
          </Button>
        </div>
      </section>

      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">Explore Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">Professional Concrete Services</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Services</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair & Stabilization</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/wauconda" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Wauconda, IL</Link></li>
                <li><Link href="/service-area/fox-lake" className="text-slate-600 hover:text-primary transition-colors">Concrete & Masonry Services in Fox Lake</Link></li>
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
      <Footer />
    </div>
  );
}