import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET || "production";
const token =
  typeof window === "undefined" ? process.env.SANITY_READ_TOKEN : undefined;

export const client = createClient({
  projectId,
  dataset,
  useCdn: !token, // Use CDN when no token, API when token present (for drafts)
  apiVersion: "2025-11-30",
  token,
});

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(source: SanityImageSource) {
  // auto("format") lets Sanity's CDN pick the encoding from the request's
  // Accept header: WebP or AVIF where the browser takes it, the original
  // format everywhere else (social card crawlers included).
  return builder.image(source).auto("format");
}

/**
 * The social card image (og:image, twitter:image), at the 1200x630 the
 * card formats are built around.
 *
 * Link-preview crawlers don't advertise WebP or AVIF, so auto("format")
 * hands them the original upload, and a PNG screenshot at this size runs
 * past a megabyte. Asking for JPEG outright gives every crawler a small
 * file whatever it says it accepts.
 */
export function shareImageUrl(source: SanityImageSource) {
  return builder
    .image(source)
    .width(1200)
    .height(630)
    .fit("crop")
    .format("jpg")
    .quality(80)
    .url();
}
