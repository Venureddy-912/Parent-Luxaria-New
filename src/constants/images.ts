/** Hero image imported from Figma */
export const HERO_IMAGE = "figma:asset/3be6acb430bf49414d5658f62c9a730f6b9c70f1.png";

/** Event category images - TODO: Replace with unique images per category via CMS */
export const EVENT_IMAGES = {
  DEFAULT: "https://images.unsplash.com/photo-1747302653826-42c6cd7295f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjB5b2dhJTIwZml0bmVzc3xlbnwxfHx8fDE3NjIzNjAwMzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  YOGA: "https://images.unsplash.com/photo-1747302653826-42c6cd7295f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjB5b2dhJTIwZml0bmVzc3xlbnwxfHx8fDE3NjIzNjAwMzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  MUSIC: "https://images.unsplash.com/photo-1747302653826-42c6cd7295f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjB5b2dhJTIwZml0bmVzc3xlbnwxfHx8fDE3NjIzNjAwMzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  ART: "https://images.unsplash.com/photo-1747302653826-42c6cd7295f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjB5b2dhJTIwZml0bmVzc3xlbnwxfHx8fDE3NjIzNjAwMzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  LITERATURE: "https://images.unsplash.com/photo-1747302653826-42c6cd7295f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjB5b2dhJTIwZml0bmVzc3xlbnwxfHx8fDE3NjIzNjAwMzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  GARDENING: "https://images.unsplash.com/photo-1747302653826-42c6cd7295f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGVsZGVybHklMjB5b2dhJTIwZml0bmVzc3xlbnwxfHx8fDE3NjIzNjAwMzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
} as const;

/** Base64 SVG placeholder for broken images */
export const ERROR_IMAGE_SRC =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";

/** Get event image URL by category, falls back to DEFAULT */
export function getEventImage(category: string): string {
  const key = category.toUpperCase() as keyof typeof EVENT_IMAGES;
  return EVENT_IMAGES[key] || EVENT_IMAGES.DEFAULT;
}

/** Optimize Unsplash image URL with width/height and WebP format */
export function optimizeImageUrl(url: string, width?: number, height?: number): string {
  if (!url || typeof url !== "string" || !url.includes("unsplash.com")) return url || "";
  try {
    const urlObj = new URL(url);
    if (width) urlObj.searchParams.set("w", width.toString());
    if (height) urlObj.searchParams.set("h", height.toString());
    urlObj.searchParams.set("fm", "webp");
    urlObj.searchParams.set("q", "85");
    return urlObj.toString();
  } catch {
    return url;
  }
}

/** Generate responsive srcset string for Unsplash images */
export function generateSrcSet(baseUrl: string): string {
  if (!baseUrl || typeof baseUrl !== "string" || !baseUrl.includes("unsplash.com")) return "";
  try {
    const sizes = [640, 750, 828, 1080, 1200, 1920];
    return sizes.map((size) => `${optimizeImageUrl(baseUrl, size)} ${size}w`).join(", ");
  } catch {
    return "";
  }
}
