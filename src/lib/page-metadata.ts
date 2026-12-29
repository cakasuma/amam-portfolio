import type { Metadata } from "next";

/**
 * Site-wide Open Graph defaults.
 *
 * Next merges metadata shallowly: a page that sets `openGraph` replaces the
 * layout's object wholesale rather than extending it. Pages therefore spread
 * these back in via `localizedPageMetadata`, or the site name, type and card
 * copy would silently drop off every subpage preview.
 */
export const BASE_OPEN_GRAPH = {
  type: "website",
  siteName: "Mustofa Amami Portfolio",
  title: "Mustofa Amami - Full-Stack Developer & UI/UX Enthusiast",
  description:
    "Professional portfolio showcasing full-stack development expertise, modern web technologies, and creative problem-solving.",
} satisfies NonNullable<Metadata["openGraph"]>;

/**
 * Canonical, `hreflang` alternates and Open Graph URL for one locale-scoped
 * page, so each page points at itself instead of inheriting the site root.
 *
 * @param lng  The active locale (`en` or `id`).
 * @param path The route below the locale, with a leading slash, e.g.
 *             `/resume`. Empty for the locale's home page.
 */
export function localizedPageMetadata(
  lng: string,
  path = ""
): Pick<Metadata, "alternates" | "openGraph"> {
  const url = `/${lng}${path}`;

  return {
    alternates: {
      canonical: url,
      languages: {
        "en-US": `/en${path}`,
        "id-ID": `/id${path}`,
      },
    },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      url,
      locale: lng === "id" ? "id_ID" : "en_US",
    },
  };
}
