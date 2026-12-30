import type { ReactNode } from "react";
import { Link } from "wouter";
import { cityToSlug, isPriorityCitySlug, isSinglePageCitySlug } from "@shared/cities";

type CityPrefix = "/service-area" | "/concrete-services" | "/masonry-services";

/** URL for a town's page, or the hub page when the town has no page of its own. */
export function cityHref(prefix: CityPrefix, city: string): string {
  const slug = cityToSlug(city);
  if (isSinglePageCitySlug(slug)) return `/service-area/${slug}`;
  return isPriorityCitySlug(slug) ? `${prefix}/${slug}` : prefix;
}

/**
 * Links to a city landing page only when that town still has one (priority
 * cities in shared/cities.ts). Other towns render as plain, non-clickable text
 * so the site never links into a redirect.
 */
export default function CityLink({
  prefix,
  city,
  className,
  children,
  testId,
}: {
  prefix: CityPrefix;
  city: string;
  className?: string;
  children: ReactNode;
  testId?: string;
}) {
  const slug = cityToSlug(city);
  if (isPriorityCitySlug(slug)) {
    return (
      <Link href={cityHref(prefix, city)} className={className} data-testid={testId}>
        {children}
      </Link>
    );
  }
  if (className) {
    return (
      <span className={className} data-testid={testId}>
        {children}
      </span>
    );
  }
  return <>{children}</>;
}
