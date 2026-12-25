import type { MetadataRoute } from "next";
import { origin, pages } from "@/lib/site";
import { getMeetings } from "@/lib/meetings";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const meetings = await getMeetings();
  return [...Object.keys(pages), ...meetings.map(({ id }) => "/meetings/" + encodeURIComponent(id))]
    .map(path => ({ url: origin + path }));
}
