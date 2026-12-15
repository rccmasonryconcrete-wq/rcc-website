import { Phone, DollarSign, CheckCircle2 } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Button } from "@/components/ui/button";

interface FinancingBannerProps {
  variant?: "full" | "compact";
}

export default function FinancingBanner({ variant = "full" }: FinancingBannerProps) {
  if (variant === "compact") {
    return (
      <section className="py-10 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full shrink-0">
                <DollarSign className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">Financing Available for Larger Projects</h3>
                <p className="text-slate-600 text-sm">Flexible payment options to fit your budget. Call to learn more.</p>
              </div>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-6 h-11 shrink-0" asChild>
              <a href="tel:224-441-5284" data-testid="btn-financing-call">
                <Phone className="mr-2 h-4 w-4" />
                Ask About Financing
              </a>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-bold mb-4">
              <DollarSign className="h-4 w-4" />
              Flexible Payment Options
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Financing Available for Larger Projects
            </h2>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              Don't let budget hold back the repairs your property needs. We offer financing options for qualifying projects so you can get the work done now and pay over time. Whether it's a full brick restoration, foundation repair, commercial masonry, or a new concrete driveway — ask us about affordable payment plans.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Competitive rates for qualifying customers",
                "Flexible terms to fit your monthly budget",
                "Quick approval process — apply when you get your estimate",
                "Available for residential and commercial projects",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-slate-200 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 text-center">
            <DollarSign className="h-14 w-14 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-black text-white mb-2">Get Started Today</h3>
            <p className="text-slate-400 mb-6">Call us to discuss your project and financing options. Free estimates with no obligation.</p>
            <div className="flex flex-col gap-3">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold w-full h-14 text-lg" asChild>
                <a href="tel:224-441-5284" data-testid="btn-financing-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 font-bold w-full h-12" asChild>
                <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-financing-contact">
                  Request a Free Estimate
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
