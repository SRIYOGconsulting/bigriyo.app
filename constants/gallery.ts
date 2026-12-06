import { galleryItems } from "@/data";
import { GalleryTab } from "@/types";

export const galleryTabs: { id: GalleryTab; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "featured", label: "Featured Services" },
  { id: "popular", label: "Popular Services" },
  { id: "general", label: "General Services" }
];

export const gallerySections = [
  { id: "featured" as const, heading: "Featured Services", items: galleryItems.slice(0, 6) },
  { id: "popular" as const, heading: "Popular Services", items: galleryItems.slice(6, 12) },
  { id: "general" as const, heading: "General Services", items: galleryItems.slice(12) }
];
