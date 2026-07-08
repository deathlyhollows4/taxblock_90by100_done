import type { MetadataRoute } from "next";
import { services } from "@/lib/content";

export const dynamic = "force-static";

const siteUrl = "https://taxblock.in";
const lastModified = new Date("2026-07-06");

type SitemapEntry = {
  route: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

function routePriority(route: string) {
  if (route === "/") return 1.0;
  if (route === "/services") return 0.9;
  if (route.startsWith("/services/")) return 0.85;
  if (route === "/contact" || route === "/faq") return 0.7;
  if (route === "/privacy" || route === "/terms" || route === "/refund-policy") return 0.3;
  return 0.6;
}

function routeChangeFrequency(route: string): SitemapEntry["changeFrequency"] {
  if (route === "/" || route === "/services" || route.startsWith("/services/")) return "weekly";
  if (route === "/privacy" || route === "/terms" || route === "/refund-policy") return "yearly";
  return "monthly";
}

function normalizeRoute(route: string) {
  return route === "/" ? "/" : route.replace(/\/$/, "");
}

const serviceRoutes = services
  .map((service) => service.href)
  .filter((href) => href.startsWith("/services/"));

const allowedRoutes = [
  "/",
  "/services",
  "/services/assisted-itr-filing",
  "/services/self-itr-filing",
  "/services/gst-return-filing",
  "/services/bookkeeping-accounting",
  "/services/tax-audit-business-audit",
  "/services/notice-revision",
  "/services/nri-foreign-asset-us-tax",
  "/contact",
  "/faq",
  "/privacy",
  "/terms",
  "/refund-policy"
];

const sitemapRoutes = Array.from(new Set([...allowedRoutes, ...serviceRoutes]))
  .map(normalizeRoute)
  .map((route): SitemapEntry => ({
    route,
    changeFrequency: routeChangeFrequency(route),
    priority: routePriority(route)
  }));

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes.map(({ route, changeFrequency, priority }) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency,
    priority
  }));
}
