import React, { lazy, Suspense, type ComponentType } from "react";
import { Switch, Route, Redirect, useLocation } from "wouter";
import SiteHeader from "@/components/SiteHeader";

type PageModule = { default: ComponentType<any> };
type Loader = () => Promise<PageModule>;

interface LazyPage {
  (props: any): React.ReactElement;
  preload: () => Promise<void>;
}

function lazyPage(loader: Loader): LazyPage {
  let resolved: ComponentType<any> | null = null;
  let promise: Promise<void> | null = null;
  const LazyComp = lazy(loader);

  function Page(props: any) {
    if (resolved) {
      const C = resolved;
      return <C {...props} />;
    }
    return <LazyComp {...props} />;
  }
  Page.preload = () => {
    if (!promise) {
      promise = loader().then((m) => {
        resolved = m.default;
      });
    }
    return promise;
  };
  return Page;
}

const NotFound = lazyPage(() => import("@/pages/not-found"));

interface RouteDef {
  path: string;
  component: LazyPage;
}

export const routeDefs: RouteDef[] = [
  { path: "/lintel-repair", component: lazyPage(() => import("@/pages/LintelRepair")) },
  { path: "/masonry-repair", component: lazyPage(() => import("@/pages/MasonryRepair")) },
  { path: "/masonry-contractor-near-me", component: lazyPage(() => import("@/pages/MasonryContractorNearMe")) },
  { path: "/", component: lazyPage(() => import("@/pages/Home")) },
  { path: "/tuckpointing", component: lazyPage(() => import("@/pages/Tuckpointing")) },
  { path: "/stone-masonry", component: lazyPage(() => import("@/pages/StoneMasonry")) },
  { path: "/brick-veneer", component: lazyPage(() => import("@/pages/BrickVeneer")) },
  { path: "/chimney-repair", component: lazyPage(() => import("@/pages/ChimneyRepair")) },
  { path: "/masonry-cleaning", component: lazyPage(() => import("@/pages/MasonryCleaning")) },
  { path: "/stair-repair", component: lazyPage(() => import("@/pages/StairRepair")) },
  { path: "/foundation-repair", component: lazyPage(() => import("@/pages/FoundationRepair")) },
  { path: "/underpinning", component: lazyPage(() => import("@/pages/Underpinning")) },
  { path: "/historic-masonry-restoration", component: lazyPage(() => import("@/pages/HistoricMasonryRestoration")) },
  { path: "/driveways-patios", component: lazyPage(() => import("@/pages/DrivewaysPatios")) },
  { path: "/stamped-concrete", component: lazyPage(() => import("@/pages/StampedConcrete")) },
  { path: "/garage-floors", component: lazyPage(() => import("@/pages/GarageFloors")) },
  { path: "/pool-decks", component: lazyPage(() => import("@/pages/PoolDecks")) },
  { path: "/concrete-repair", component: lazyPage(() => import("@/pages/ConcreteRepair")) },
  { path: "/commercial-concrete", component: lazyPage(() => import("@/pages/CommercialConcrete")) },
  { path: "/commercial-masonry-contractor", component: lazyPage(() => import("@/pages/CommercialMasonryContractor")) },
  { path: "/commercial-concrete-contractor", component: lazyPage(() => import("@/pages/CommercialConcreteContractor")) },
  { path: "/commercial-retaining-walls", component: lazyPage(() => import("@/pages/CommercialRetainingWalls")) },
  { path: "/parking-lot-concrete", component: lazyPage(() => import("@/pages/ParkingLotConcrete")) },
  { path: "/commercial-bollard-installation", component: lazyPage(() => import("@/pages/CommercialBollardInstallation")) },
  { path: "/warehouse-concrete-floors", component: lazyPage(() => import("@/pages/WarehouseConcreteFloors")) },
  { path: "/loading-dock-concrete", component: lazyPage(() => import("@/pages/LoadingDockConcrete")) },
  { path: "/industrial-concrete-slabs", component: lazyPage(() => import("@/pages/IndustrialConcreteSlabs")) },
  { path: "/assisted-living-masonry-contractor", component: lazyPage(() => import("@/pages/AssistedLivingMasonry")) },
  { path: "/apartment-building-masonry-repair", component: lazyPage(() => import("@/pages/ApartmentBuildingMasonry")) },
  { path: "/brick-building-repair", component: lazyPage(() => import("@/pages/BrickBuildingRepair")) },
  { path: "/tuckpointing-contractor", component: lazyPage(() => import("@/pages/TuckpointingContractor")) },
  { path: "/foundation-repair-contractor", component: lazyPage(() => import("@/pages/FoundationRepairContractor")) },
  { path: "/commercial-services", component: lazyPage(() => import("@/pages/CommercialServices")) },
  { path: "/commercial-building-restoration", component: lazyPage(() => import("@/pages/CommercialBuildingRestoration")) },
  { path: "/commercial-sidewalks-curbs", component: lazyPage(() => import("@/pages/CommercialSidewalksCurbs")) },
  { path: "/commercial-foundation-repair", component: lazyPage(() => import("@/pages/CommercialFoundationRepair")) },
  { path: "/masonry-services", component: lazyPage(() => import("@/pages/MasonryServices")) },
  { path: "/products", component: lazyPage(() => import("@/pages/Products")) },
  { path: "/stamped-concrete-patterns", component: lazyPage(() => import("@/pages/StampedConcretePatterns")) },
  { path: "/concrete-stains", component: lazyPage(() => import("@/pages/ConcreteStains")) },
  { path: "/mortar-colors", component: lazyPage(() => import("@/pages/MortarColors")) },
  { path: "/masonry-supply", component: lazyPage(() => import("@/pages/MasonrySupply")) },
  { path: "/manufactured-stone", component: lazyPage(() => import("@/pages/ManufacturedStone")) },
  { path: "/natural-stone", component: lazyPage(() => import("@/pages/NaturalStone")) },
  { path: "/concrete-steps", component: lazyPage(() => import("@/pages/ConcreteSteps")) },
  { path: "/concrete-sidewalks", component: lazyPage(() => import("@/pages/ConcreteSidewalks")) },
  { path: "/concrete-services", component: lazyPage(() => import("@/pages/ConcreteServices")) },
  { path: "/projects", component: lazyPage(() => import("@/pages/Projects")) },
  { path: "/projects/:slug", component: lazyPage(() => import("@/pages/ProjectPage")) },
  { path: "/testimonials", component: lazyPage(() => import("@/pages/Testimonials")) },
  { path: "/service-area", component: lazyPage(() => import("@/pages/ServiceArea")) },
  { path: "/service-area/:city", component: lazyPage(() => import("@/pages/CityPage")) },
  { path: "/concrete-services/:city", component: lazyPage(() => import("@/pages/CityConcretePage")) },
  { path: "/masonry-services/:city", component: lazyPage(() => import("@/pages/CityMasonryPage")) },
  { path: "/contact-us", component: lazyPage(() => import("@/pages/ContactUs")) },
  { path: "/faq", component: lazyPage(() => import("@/pages/FAQ")) },
  { path: "/learn", component: lazyPage(() => import("@/pages/learn/LearnHub")) },
  { path: "/learn/topics/:topic", component: lazyPage(() => import("@/pages/learn/LearnTopic")) },
  { path: "/learn/brick-doctor", component: lazyPage(() => import("@/pages/learn/BrickDoctor")) },
  { path: "/learn/tuckpointing-quiz", component: lazyPage(() => import("@/pages/learn/TuckpointingQuiz")) },
  { path: "/learn/cost-estimator", component: lazyPage(() => import("@/pages/learn/CostEstimator")) },
  { path: "/learn/driveway-anatomy", component: lazyPage(() => import("@/pages/learn/DrivewayAnatomy")) },
  { path: "/learn/freeze-thaw", component: lazyPage(() => import("@/pages/learn/FreezeThaw")) },
  { path: "/learn/concrete-curing-timeline", component: lazyPage(() => import("@/pages/learn/CuringTimeline")) },
  { path: "/learn/retaining-wall-anatomy", component: lazyPage(() => import("@/pages/learn/RetainingWallAnatomy")) },
  { path: "/blog", component: lazyPage(() => import("@/pages/Blog")) },
  { path: "/blog/:slug", component: lazyPage(() => import("@/pages/BlogArticle")) },
  { path: "/about", component: lazyPage(() => import("@/pages/About")) },
  { path: "/masonry-fireplaces", component: lazyPage(() => import("@/pages/MasonryFireplaces")) },
  { path: "/new-construction", component: lazyPage(() => import("@/pages/NewConstruction")) },
  { path: "/masonry-renovations", component: lazyPage(() => import("@/pages/MasonryRenovations")) },
  { path: "/caulking-expansion-joints", component: lazyPage(() => import("@/pages/CaulkingExpansionJoints")) },
  { path: "/skim-coating", component: lazyPage(() => import("@/pages/SkimCoating")) },
  { path: "/limestone-installation", component: lazyPage(() => import("@/pages/LimestoneInstallation")) },
  { path: "/window-door-leak-repair", component: lazyPage(() => import("@/pages/WindowDoorLeakRepair")) },
  { path: "/masonry-design", component: lazyPage(() => import("@/pages/MasonryDesign")) },
  { path: "/retaining-walls", component: lazyPage(() => import("@/pages/RetainingWalls")) },
  { path: "/cracked-brick-repair", component: lazyPage(() => import("@/pages/CrackedBrickRepair")) },
  { path: "/leaning-chimney-repair", component: lazyPage(() => import("@/pages/LeaningChimneyRepair")) },
  { path: "/spalling-brick-repair", component: lazyPage(() => import("@/pages/SpallingBrickRepair")) },
  { path: "/sinking-concrete-driveway-repair", component: lazyPage(() => import("@/pages/SinkingConcreteDrivewayRepair")) },
  { path: "/uneven-sidewalk-repair", component: lazyPage(() => import("@/pages/UnevenSidewalkRepair")) },
  { path: "/foundation-wall-crack-repair", component: lazyPage(() => import("@/pages/FoundationWallCrackRepair")) },
  { path: "/tuckpointing-mchenry-county-il", component: lazyPage(() => import("@/pages/TuckpointingMcHenryCounty")) },
  { path: "/chimney-repair-lake-county-il", component: lazyPage(() => import("@/pages/ChimneyRepairLakeCounty")) },
  { path: "/concrete-driveway-lakemoor-il", component: lazyPage(() => import("@/pages/ConcreteDrivewayLakemoor")) },
  { path: "/stamped-concrete-mchenry-il", component: lazyPage(() => import("@/pages/StampedConcreteMcHenry")) },
  { path: "/retaining-walls-northern-illinois", component: lazyPage(() => import("@/pages/RetainingWallsNorthernIllinois")) },
  { path: "/review/:token", component: lazyPage(() => import("@/pages/ReviewLanding")) },
  { path: "/admin/reviews", component: lazyPage(() => import("@/pages/AdminReviews")) },
];

function matchesPattern(pattern: string, pathname: string): boolean {
  const patternParts = pattern.split("/").filter(Boolean);
  const pathParts = pathname.split("/").filter(Boolean);
  if (patternParts.length !== pathParts.length) return false;
  return patternParts.every(
    (part, i) => part.startsWith(":") || part === pathParts[i],
  );
}

export function findRouteForPath(pathname: string): LazyPage {
  const cleanPath = pathname.split("?")[0].split("#")[0];
  if (cleanPath === "/concrete" || cleanPath === "/concrete/") {
    // Redirect routes render the /concrete-services page after redirect
    const target = routeDefs.find((r) => r.path === "/concrete-services");
    if (target) return target.component;
  }
  const match = routeDefs.find((r) => matchesPattern(r.path, cleanPath));
  return match ? match.component : NotFound;
}

export async function preloadRouteForPath(pathname: string): Promise<void> {
  const cleanPath = pathname.split("?")[0].split("#")[0];
  await findRouteForPath(pathname).preload();
  const blogMatch = cleanPath.match(/^\/blog\/([^/]+)\/?$/);
  if (blogMatch) {
    const { preloadArticle } = await import("@/data/blog");
    await preloadArticle(decodeURIComponent(blogMatch[1]));
  }
}

const suspenseFallback = (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-10 h-10 border-4 border-slate-200 border-t-[#9e1b22] rounded-full animate-spin" aria-label="Loading" />
  </div>
);

// Pages that should not show the public site menu.
const NO_HEADER_PREFIXES = ["/admin", "/review/"];

export function AppRoutes() {
  const [location] = useLocation();
  const showHeader = !NO_HEADER_PREFIXES.some((p) => location.startsWith(p));
  return (
    <>
    {showHeader && <SiteHeader />}
    <Suspense fallback={suspenseFallback}>
      <Switch>
        {routeDefs.map(({ path, component }) => (
          <Route key={path} path={path} component={component} />
        ))}
        <Route path="/concrete">{() => <Redirect to="/concrete-services" />}</Route>
        <Route path="/concrete/">{() => <Redirect to="/concrete-services" />}</Route>
        <Route component={NotFound} />
      </Switch>
    </Suspense>
    </>
  );
}
