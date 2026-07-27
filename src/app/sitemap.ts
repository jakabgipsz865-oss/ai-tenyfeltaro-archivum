import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const routes = [
  "",
  "/a-projektrol",
  "/modszertan",
  "/ugyakta",
  "/forrasarchivum",
  "/etika-jog-adatvedelem",
  "/kapcsolodj-be",
  "/gyik",
  "/kapcsolat",
  "/adatkezeles",
  "/jogi-nyilatkozat",
  "/sutik",
  "/akadalymentesseg",
  "/hibajelzes",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.6,
  }));
}
