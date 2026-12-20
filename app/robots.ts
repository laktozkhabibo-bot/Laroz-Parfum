import type { MetadataRoute } from "next";
import { site } from "@/site.config";

export const dynamic = "force-static";

// Demo: crawling is allowed so that the noindex meta tag on every page is seen
// (blocking in robots.txt would hide the noindex). Switch site.isDemo off when going live.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
