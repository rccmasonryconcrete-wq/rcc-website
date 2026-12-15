import { Link } from "wouter";
import CityLink from "@/components/CityLink";

const targetCities = [
  "Lakemoor", "Crystal Lake", "McHenry", "Woodstock", "Fox Lake",
  "Wauconda", "Cary", "Grayslake", "Mundelein", "Round Lake",
  "Barrington", "Libertyville", "Antioch", "Lake Zurich", "Huntley"
];

interface Props {
  serviceName?: string;
}

export default function ProudlyServingSection({ serviceName }: Props) {
  return (
    <section className="py-20 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl font-black text-primary mb-4">Areas We Serve</h2>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
          {serviceName
            ? `Professional ${serviceName.toLowerCase()} services across McHenry & Lake County, IL.`
            : "Professional masonry & concrete services across McHenry & Lake County, IL."}
        </p>
        <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
          {targetCities.map((city, i) => {
            const label = serviceName ? `${serviceName} in ${city}, IL` : `${city}, IL`;
            return (
              <CityLink
                key={i}
                prefix="/service-area"
                city={city}
                className="px-5 py-2.5 bg-slate-100 rounded-full text-slate-700 font-semibold text-sm shadow-sm border border-slate-200 hover:bg-white hover:text-primary transition-colors"
              >
                {label}
              </CityLink>
            );
          })}
        </div>
        <div className="mt-6">
          <Link href="/service-area" className="text-primary font-bold hover:underline">
            View All 71 Service Areas →
          </Link>
        </div>
      </div>
    </section>
  );
}
