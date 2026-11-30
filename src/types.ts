import type { ImageMetadata } from 'astro';

/** Page metadata for `BaseHead` and layouts. */
export interface SeoProps {
  /** Page title. The site name is appended. */
  title?: string;
  /** Page and social description. Defaults to `SITE_DESCRIPTION`. */
  description?: string;
  /** Social image. An imported image is optimised; a string is used as a path. */
  image?: string | ImageMetadata;
  /** Open Graph type. */
  type?: "website" | "article";
  /** Override `NOINDEX_ROUTES` for this page's robots tag. */
  noindex?: boolean;
  /** What kind of page this is, so search engines can describe it correctly. */
  schemaType?:
    | "WebPage"
    | "AboutPage"
    | "ContactPage"
    | "CollectionPage"
    | "Article"
    | "BlogPosting"
    | "FAQPage";
  /**
   * Advanced override for the extra information search engines read about the
   * page. Leave it out to use the automatic version. An object adds to or
   * replaces parts of it, an array replaces it, and `false` turns it off.
   */
  schema?: Record<string, unknown> | Record<string, unknown>[] | false;
}
