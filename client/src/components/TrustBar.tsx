import { Users, Briefcase, Award, Star } from "lucide-react";
import { AGGREGATE_RATING } from "@shared/reviews";

const stats = [
  { icon: Star, value: `${AGGREGATE_RATING.ratingValue.toFixed(1)}★`, label: `Google Rating (${AGGREGATE_RATING.reviewCount} reviews)` },
  { icon: Briefcase, value: "500+", label: "Projects Completed" },
  { icon: Users, value: "350+", label: "Customers Served" },
  { icon: Award, value: "15+", label: "Years of Field Experience" },
];

interface TrustBarProps {
  variant?: "dark" | "light";
}

export default function TrustBar({ variant = "dark" }: TrustBarProps) {
  const isDark = variant === "dark";

  return (
    <section className={isDark ? "bg-slate-900 py-10 border-b border-slate-800" : "bg-slate-50 py-10 border-y border-slate-200"}>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-2" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}>
              <div className={`p-3 rounded-full ${isDark ? "bg-primary/20" : "bg-primary/10"}`}>
                <stat.icon className={`w-6 h-6 ${isDark ? "text-primary" : "text-primary"}`} />
              </div>
              <span className={`text-3xl md:text-4xl font-black ${isDark ? "text-white" : "text-slate-900"}`}>{stat.value}</span>
              <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-slate-500"}`}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
