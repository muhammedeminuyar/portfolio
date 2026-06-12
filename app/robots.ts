import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://portfolio-nu-amber-r5qsnaw7eh.vercel.app/sitemap.xml",
  };
}
