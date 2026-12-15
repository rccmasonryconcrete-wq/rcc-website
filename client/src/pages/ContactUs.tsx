import { Phone, MapPin, Mail, Clock, ShieldCheck, Star, ArrowRight } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";

import logoImage from "@assets/rcc-logo_1772650162043.webp";

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="Free Quote in Lakemoor, IL"
        description="Free masonry & concrete estimate in McHenry & Lake County, IL. Tuckpointing, driveways, chimney & foundation repair. Call (224) 441-5284 or request a quote online."
        canonical="/contact-us"
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-900 via-slate-800 to-primary/80"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg uppercase">
              <Phone className="h-4 w-4" />
              Get In Touch
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg" data-testid="text-page-title">
              Contact <span className="text-primary">RCC</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-3xl font-medium drop-shadow leading-relaxed">
              Whether you need tuckpointing to protect your home from freeze-thaw damage, a new driveway, chimney repair, foundation crack injection, or commercial concrete work, RCC Masonry & Concrete is here to deliver expert craftsmanship. Our licensed, bonded team provides honest assessments and detailed written estimates with no pressure and no obligation. Contact us today for a free on-site inspection and quote. We respond quickly and work around your schedule.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-hero-quote">
                  Request a Free Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-slate-900">How to Reach Us</h2>
            <p className="text-xl text-slate-600">
              We're available Monday through Saturday to discuss your project and provide a free, no-obligation estimate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow" data-testid="card-contact-phone">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Phone</h3>
              <a
                href="tel:224-441-5284"
                className="text-primary font-bold text-lg hover:text-primary/80 transition-colors"
                data-testid="link-phone-main"
              >
                (224) 441-5284
              </a>
              <p className="text-slate-500 text-sm mt-2">Call or text anytime</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow" data-testid="card-contact-email">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Email</h3>
              <a
                href="mailto:rccmanagement@outlook.com"
                className="text-primary font-bold text-lg hover:text-primary/80 transition-colors"
                data-testid="link-email"
              >
                rccmanagement@outlook.com
              </a>
              <p className="text-slate-500 text-sm mt-2">We respond within 24 hours</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow" data-testid="card-contact-location">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Locations</h3>
              <p className="text-slate-700 font-bold text-lg" data-testid="text-location">Lakemoor, IL</p>
              <p className="text-slate-500 text-sm mb-3">McHenry & Lake County</p>
              <p className="text-slate-700 font-bold text-lg" data-testid="text-location-northfield">2450 Waukegan Rd, Northfield, IL 60093</p>
              <p className="text-slate-500 text-sm mt-1">Chicago North Shore</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow" data-testid="card-contact-hours">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Hours</h3>
              <p className="text-slate-700 font-bold text-lg" data-testid="text-hours">Mon-Sat 7am-6pm</p>
              <p className="text-slate-500 text-sm mt-2">Closed Sundays</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6">
                Service Area
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                RCC Masonry & Concrete proudly serves all communities throughout McHenry County and Lake County, Illinois. From Crystal Lake to Grayslake, Woodstock to Wauconda—we're your trusted local masonry and concrete experts.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["McHenry County", "Lake County", "Lakemoor", "Crystal Lake", "McHenry", "Wauconda", "Fox Lake", "Woodstock", "Cary", "Grayslake"].map((area, i) => (
                  <span key={i} className="px-4 py-2 bg-white rounded-full text-slate-700 font-semibold shadow-sm border border-slate-200 text-sm">
                    {area}
                  </span>
                ))}
              </div>
              <Link href="/service-area">
                <span className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors cursor-pointer" data-testid="link-service-area">
                  View All Service Areas <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>

            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm" data-testid="card-google-maps">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <span className="text-slate-600 font-medium">5-Star Rated on Google</span>
                </div>
                <p className="text-slate-600 mb-6">
                  Find us on Google Maps and read reviews from satisfied homeowners across McHenry and Lake County.
                </p>
                <Button className="bg-primary hover:bg-primary/90 text-white font-bold" asChild>
                  <a
                    href="https://www.google.com/maps/place/RCC+Masonry+%26+Concrete/@42.328919,-88.1972363,17z/data=!3m1!4b1!4m6!3m5!1s0x880fc7ebbf39b2ff:0x8a734f3f0956b2c6!8m2!3d42.328919!4d-88.1972363!16s%2Fg%2F11vx0zcncc?entry=ttu&g_ep=EgoyMDI2MDMwMi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noreferrer"
                    data-testid="link-google-maps"
                  >
                    <MapPin className="mr-2 h-4 w-4" />
                    View on Google Maps
                  </a>
                </Button>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm" data-testid="card-licensed">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <ShieldCheck className="w-10 h-10 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Licensed & Insured</h3>
                    <p className="text-slate-600">Full liability coverage for your protection and peace of mind.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Whether it's a quick repair or a complete restoration, our team is ready to deliver expert craftsmanship. Call today for your free estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-footer-quote">
                Request a Free Quote
                <ArrowRight className="ml-3 h-6 w-6" />
              </a>
            </Button>
            <span className="text-white/80 font-bold uppercase tracking-widest text-sm">OR</span>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-16 w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">Explore Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">Concrete Services & Flatwork</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">Full-Service Masonry Contractor</Link></li>
                <li><Link href="/stamped-concrete" className="text-slate-600 hover:text-primary transition-colors">Stamped Concrete Patios & Driveways</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/lakemoor" className="text-slate-600 hover:text-primary transition-colors">Masonry & Concrete Contractor in Lakemoor</Link></li>
                <li><Link href="/service-area/woodstock" className="text-slate-600 hover:text-primary transition-colors">Concrete Services in Woodstock, IL</Link></li>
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