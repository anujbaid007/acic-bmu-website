import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

export const dynamic = "force-static";

const paths = [
  "",
  "/about",
  "/about/board",
  "/about/steering-committee",
  "/about/mentors",
  "/about/team",
  "/programs",
  "/programs/incubation",
  "/programs/mera-business",
  "/programs/yuva-udyami",
  "/programs/corporate-innovation",
  "/programs/cif",
  "/startups",
  "/events",
  "/gallery",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: siteUrl + path }));
}
