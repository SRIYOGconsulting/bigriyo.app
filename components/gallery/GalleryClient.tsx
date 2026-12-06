"use client";

import { useState, useEffect } from "react";
import { GalleryItem, GalleryTab } from "@/types";
import Image from "next/image";
import { gallerySections, galleryTabs } from "@/constants";
import { galleryItems } from "@/data";

const GalleryClient = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryTab>("all");
  const [lightbox, setLightbox] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightbox]);

  const visibleSections =
    activeCategory === "all" ? gallerySections : gallerySections.filter((section) => section.id === activeCategory);

  const galleryLength = galleryItems.length;

  const closeLightbox = () => {
    setLightbox(false);
    setSelectedIndex(null);
  };

  const goPrev = () => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? galleryLength - 1 : prev - 1;
    });
  };

  const goNext = () => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % galleryLength;
    });
  };

  const handleSelectItem = (item: GalleryItem) => {
    const globalIdx = galleryItems.findIndex((gItem) => (gItem.id ? gItem.id === item.id : gItem.src === item.src));
    if (globalIdx !== -1) {
      setSelectedIndex(globalIdx);
      setLightbox(true);
    }
  };

  return (
    <>
      {/* Filter Navbar */}
      <nav aria-label="Gallery service categories" className="mb-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {galleryTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                aria-pressed={isActive}
                className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-secondary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-muted/50"
                }`}>
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Grid Section */}
      <section className="space-y-12">
        {visibleSections.map((section) => (
          <div key={section.id}>
            <h2 className="mb-4 font-bold text-2xl">{section.heading}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items.map((item) => (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectItem(item);
                    }
                  }}
                  className="group relative w-full h-72 rounded-xl overflow-hidden shadow-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white font-medium text-sm drop-shadow-md">{item.alt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Lightbox Overlay */}
      {lightbox && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 select-none"
          onClick={closeLightbox}>
          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous image"
            className="fixed left-6 top-1/2 -translate-y-1/2 z-50 bg-primary/80 lg:bg-transparent p-2 lg:p-4 rounded-full cursor-pointer">
            <Image
              width={32}
              height={32}
              src="/icons/left.svg"
              alt="Previous"
              className="w-4 md:w-6 lg:w-8 h-4 md:h-6 lg:h-8"
            />
          </button>

          {/* Main Image View */}
          <div
            className="relative flex flex-col items-center justify-center max-w-full max-h-[80vh]"
            onClick={(e) => e.stopPropagation()}>
            <Image
              width={1200}
              height={800}
              src={galleryItems[selectedIndex].src}
              alt={galleryItems[selectedIndex].alt}
              className="max-w-full max-h-[75vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
              priority
            />
            {galleryItems[selectedIndex].alt && (
              <p className="mt-2 text-sm text-gray-300 text-center font-medium">{galleryItems[selectedIndex].alt}</p>
            )}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next image"
            className="fixed right-6 top-1/2 -translate-y-1/2 z-50 bg-primary/80 lg:bg-transparent p-2 lg:p-4 rounded-full cursor-pointer">
            <Image
              width={32}
              height={32}
              src="/icons/right.svg"
              alt="Next"
              className="w-4 md:w-6 lg:w-8 h-4 md:h-6 lg:h-8"
            />
          </button>

          {/* Footer Controls */}
          <div className="fixed bottom-6 left-0 right-0 px-6 flex flex-col gap-2 items-center justify-center z-50">
            <span className="text-white font-medium text-sm">
              {selectedIndex + 1} / {galleryItems.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="text-failure bg-failure p-2 cursor-pointer rounded-full">
              <Image width={16} height={16} src="/icons/cross.svg" alt="cross" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default GalleryClient;
