import { Phone, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";

export default function MobileCTABar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] safe-area-bottom" data-testid="mobile-cta-bar">
      <div className="flex items-stretch">
        <a
          href="tel:224-441-5284"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-primary text-white font-bold text-base active:bg-primary/90 transition-colors"
          data-testid="btn-mobile-bar-call"
        >
          <Phone className="h-5 w-5" />
          <span>Call Now</span>
        </a>
        <a
          href={QUOTE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-slate-900 text-white font-bold text-base active:bg-slate-800 transition-colors"
          data-testid="btn-mobile-bar-estimate"
        >
          <FileText className="h-5 w-5" />
          <span>Free Estimate</span>
        </a>
      </div>
    </div>
  );
}
