import { AGGREGATE_RATING } from "@shared/reviews";
import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Menu, X, ChevronDown, Star, Clock, MapPin, FileText } from "lucide-react";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import {
  masonryNav, concreteNav, commercialNav, learnNav, productsNav, primaryLinks,
  type NavItem,
} from "@/data/navigation";

const PHONE_DISPLAY = "(224) 441-5284";
const PHONE_TEL = "tel:224-441-5284";
const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/RCC+Masonry+%26+Concrete/@42.328919,-88.1972363,17z/data=!3m1!4b1!4m6!3m5!1s0x880fc7ebbf39b2ff:0x8a734f3f0956b2c6!8m2!3d42.328919!4d-88.1972363!16s%2Fg%2F11vx0zcncc";

function NavDropdown({ label, href, items, highlight }: { label: string; href: string; items: NavItem[]; highlight?: boolean }) {
  return (
    <div className="relative group">
      <Link
        href={href}
        className={`flex items-center gap-1 py-1 transition-colors hover:text-primary ${highlight ? "text-primary" : ""}`}
      >
        {label}
        <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
      </Link>
      <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50">
        <div className="bg-white border border-slate-200 rounded-lg shadow-xl py-2 min-w-[240px]">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 text-sm text-slate-700 hover:bg-primary/5 hover:text-primary transition-colors font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileSubMenu({ label, items }: { label: string; items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full py-3 flex items-center justify-between"
        aria-expanded={open}
      >
        <span>{label}</span>
        <ChevronDown className={`h-5 w-5 text-primary transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="pl-4 pb-3 flex flex-col gap-1">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="py-1.5 text-base font-medium text-slate-600 hover:text-primary">
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/** One header for every page: contact strip, logo, full menu, call + quote buttons. */
export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  // Close the mobile menu whenever the page changes.
  useEffect(() => { setIsMenuOpen(false); }, [location]);

  return (
    <>
      <div className="bg-slate-950 text-white text-xs sm:text-sm py-2 px-4" data-testid="site-topbar">
        <div className="container mx-auto flex flex-wrap justify-center sm:justify-between items-center gap-x-6 gap-y-1 max-w-7xl">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary" /> Mon–Sat 5am–5pm</span>
            <span className="hidden md:flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" /> McHenry County · Lake County · North Shore</span>
          </div>
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-yellow-400 font-bold hover:text-yellow-300">
            <Star className="w-4 h-4 fill-current" /> {AGGREGATE_RATING.ratingValue.toFixed(1)} on Google — read reviews
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b shadow-sm" data-testid="site-header">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="h-16 md:h-20 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="RCC Masonry & Concrete — home">
              <img loading="eager" src={logoImage} alt="RCC Masonry & Concrete" width={64} height={64} className="h-11 md:h-14 w-auto" />
              <div className="hidden sm:block leading-tight">
                <span className="text-lg md:text-xl font-black text-slate-900 font-heading tracking-tight">RCC Masonry</span>
                <span className="block text-xs md:text-sm font-bold text-primary tracking-wide">&amp; Concrete</span>
              </div>
            </Link>

            <nav className="hidden xl:flex items-center gap-5 font-bold text-sm text-slate-700" aria-label="Main">
              <NavDropdown label="Masonry" href="/masonry-services" items={masonryNav} />
              <NavDropdown label="Concrete" href="/concrete-services" items={concreteNav} />
              <NavDropdown label="Commercial" href="/commercial-services" items={commercialNav} />
              <NavDropdown label="Learn" href="/learn" items={learnNav} highlight />
              <NavDropdown label="Products" href="/products" items={productsNav} />
              {primaryLinks.map((l) => (
                <Link key={l.href} href={l.href} className="hover:text-primary transition-colors">{l.label}</Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={PHONE_TEL}
                className="hidden md:flex xl:hidden 2xl:flex items-center gap-2 h-11 px-4 rounded-md border-2 border-primary text-primary font-bold whitespace-nowrap hover:bg-primary/5 transition-colors"
                data-testid="link-phone-header"
              >
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
              <a
                href={PHONE_TEL}
                className="hidden xl:flex 2xl:hidden items-center justify-center h-11 w-11 rounded-md border-2 border-primary text-primary hover:bg-primary/5 transition-colors"
                aria-label={`Call ${PHONE_DISPLAY}`}
                title={PHONE_DISPLAY}
              >
                <Phone className="h-5 w-5" />
              </a>
              <a
                href={PHONE_TEL}
                className="md:hidden flex items-center gap-1.5 h-10 px-3 rounded-md bg-primary text-white font-bold"
                data-testid="btn-call-mobile"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
              <a
                href={QUOTE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 h-11 px-4 rounded-md bg-primary text-white font-bold whitespace-nowrap shadow-md hover:bg-primary/90 transition-colors"
                data-testid="btn-header-quote"
              >
                <FileText className="h-4 w-4" /> Free Quote
              </a>
              <button
                type="button"
                className="xl:hidden text-slate-900 p-1"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="xl:hidden absolute top-full left-0 w-full bg-white border-b shadow-xl py-2 px-4 flex flex-col font-bold text-lg z-50 max-h-[80vh] overflow-y-auto">
            <MobileSubMenu label="Masonry" items={masonryNav} />
            <MobileSubMenu label="Concrete" items={concreteNav} />
            <MobileSubMenu label="Commercial" items={commercialNav} />
            <MobileSubMenu label="Learn (guides & tools)" items={learnNav} />
            <MobileSubMenu label="Products" items={productsNav} />
            {primaryLinks.map((l) => (
              <Link key={l.href} href={l.href} className="py-3 border-b border-slate-100">{l.label}</Link>
            ))}
            <div className="grid grid-cols-2 gap-3 py-4">
              <a href={PHONE_TEL} className="flex items-center justify-center gap-2 h-12 rounded-md bg-primary text-white"><Phone className="h-5 w-5" /> Call</a>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 h-12 rounded-md bg-slate-900 text-white"><FileText className="h-5 w-5" /> Free Quote</a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
