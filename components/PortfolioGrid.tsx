"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { portfolioImages, portfolioCategories, PortfolioImage } from "@/content/portfolio";
import AnimatedSection from "./AnimatedSection";

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<PortfolioImage | null>(null);

  const filtered =
    activeCategory === "All"
      ? portfolioImages
      : portfolioImages.filter((img) => img.category === activeCategory);

  const openLightbox = useCallback((img: PortfolioImage) => {
    setLightboxImage(img);
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxImage(null);
    document.body.style.overflow = "";
  }, []);

  return (
    <>
      {/* Category filter */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {portfolioCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-xs font-semibold tracking-widest uppercase border transition-colors duration-200 ${
              activeCategory === cat
                ? "bg-stone-500 border-stone-500 text-white"
                : "border-stone-500 text-stone-500 hover:bg-stone-500 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {filtered.map((img, i) => (
          <AnimatedSection key={img.src} delay={i * 0.05}>
            <button
              onClick={() => openLightbox(img)}
              className="w-full block overflow-hidden group focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500"
              aria-label={`View: ${img.title}`}
            >
              <div className="relative overflow-hidden bg-[#E8E0D5]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/40 transition-colors duration-300 flex items-end">
                  <div className="p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white text-sm font-semibold">{img.title}</p>
                    <p className="text-[#E8E0D5] text-xs mt-0.5">{img.category}</p>
                  </div>
                </div>
              </div>
            </button>
          </AnimatedSection>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
        >
          <button
            className="absolute top-4 right-4 text-white text-3xl leading-none w-10 h-10 flex items-center justify-center hover:text-stone-500 transition-colors"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            ×
          </button>
          <div
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              width={lightboxImage.width}
              height={lightboxImage.height}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
            <div className="mt-3 text-center">
              <p className="text-white font-heading text-lg">{lightboxImage.title}</p>
              <p className="text-stone-500 text-sm mt-1">{lightboxImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
