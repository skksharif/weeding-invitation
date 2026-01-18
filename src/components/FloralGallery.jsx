import React, { useEffect, useMemo, useState } from "react";

export default function FloralGallery({
  title = "Photo Gallery",
  images = [
    { src: "images/pic7.jpeg", alt: "Gallery Pic 1" },
    { src: "images/pic5.jpeg", alt: "Gallery Pic 2" },
    { src: "images/pic10.jpeg", alt: "Gallery Pic 3" },
    { src: "images/pic3.jpeg", alt: "Gallery Pic 4" },
    { src: "images/pic4.jpeg", alt: "Gallery Pic 5" },
    { src: "images/pic6.jpeg", alt: "Gallery Pic 6" },
    { src: "images/pic11.jpeg", alt: "Gallery Pic 7" },
    { src: "images/pic12.jpeg", alt: "Gallery Pic 8" },
    { src: "images/pic13.jpeg", alt: "Gallery Pic 9" },
    { src: "images/pic2.jpeg", alt: "Gallery Pic 10" },
  ],
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const active = useMemo(() => images[activeIndex], [images, activeIndex]);

  const openAt = (idx) => {
    setActiveIndex(idx);
    setOpen(true);
  };

  const close = () => setOpen(false);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + images.length) % images.length);

  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return (
    <section id="gallery" className="relative overflow-hidden py-16 sm:py-20 bg-gradient-to-b from-pink-50 via-pink-100 to-sky-200">

      <div className="mx-auto w-full max-w-6xl px-4">
        {/* Floral Title */}
        <div className="relative mx-auto mb-10 max-w-2xl text-center">
          <div className="flex items-center justify-center gap-4">
            <FloralMark side="left" />
            <h2 className="font-dancing text-3xl sm:text-4xl md:text-5xl font-light tracking-wide elevated-text">
              {title}
            </h2>
            <FloralMark side="right" />
          </div>
        </div>

        {/* Grid gallery */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {images.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              onClick={() => openAt(idx)}
              className="group w-full rounded-3xl bg-white/70 p-2 shadow-[0_10px_30px_rgba(15,23,42,0.12)] ring-1 ring-black/5 backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-[0_18px_60px_rgba(15,23,42,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
              aria-label={`Open ${img.alt}`}
              type="button"
            >
              <div className="relative overflow-hidden rounded-2xl">
                {/* Floral corner petals */}
                <CornerFloral />

                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-auto w-full rounded-2xl object-cover transition duration-500 group-hover:scale-[1.03]"
                />

                {/* Soft hover glow */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-200/25 via-transparent to-transparent" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery viewer"
          onClick={close}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3">
              <div className="min-w-0">
                <p className="font-elegant truncate text-sm font-medium text-slate-800">
                  {active?.alt}
                </p>
                <p className="font-elegant text-xs text-slate-500">
                  {activeIndex + 1} / {images.length}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <IconBtn onClick={prev} label="Previous image">
                  ‹
                </IconBtn>
                <IconBtn onClick={next} label="Next image">
                  ›
                </IconBtn>
                <IconBtn onClick={close} label="Close">
                  ✕
                </IconBtn>
              </div>
            </div>

            {/* Image */}
            <div className="relative bg-slate-50">
              <img
                src={active?.src}
                alt={active?.alt}
                className="max-h-[75vh] w-full object-contain"
              />

              {/* Bottom floral strip */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-rose-100/70 to-transparent" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------- Small UI Pieces ---------- */

function IconBtn({ children, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="h-10 w-10 rounded-full bg-white text-slate-800 shadow ring-1 ring-slate-200 transition hover:bg-rose-50 hover:ring-rose-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
    >
      <span className="text-xl leading-none">{children}</span>
    </button>
  );
}

function FloralMark({ side }) {
  // Tailwind-only floral-ish mark using dots + leaves
  const flip = side === "left" ? "" : "-scale-x-100";
  return (
    <div className={`hidden sm:flex items-center gap-2 ${flip}`}>
      <span className="h-2 w-2 rounded-full bg-rose-300" />
      <span className="h-2 w-2 rounded-full bg-pink-300" />
      <span className="h-2 w-2 rounded-full bg-amber-200" />
      <span className="h-3 w-6 rounded-full bg-emerald-200 rotate-12" />
      <span className="h-2 w-2 rounded-full bg-rose-300" />
    </div>
  );
}

function CornerFloral() {
  return (
    <>
      {/* Top-left */}
      <div className="pointer-events-none absolute left-2 top-2 h-10 w-10 opacity-90">
        <div className="absolute left-0 top-3 h-3 w-7 rounded-full bg-emerald-200/80 rotate-[-18deg]" />
        <div className="absolute left-1 top-0 h-7 w-7 rounded-full bg-rose-200/70 blur-[0.2px]" />
        <div className="absolute left-4 top-2 h-2.5 w-2.5 rounded-full bg-pink-300/80" />
      </div>

      {/* Bottom-right */}
      <div className="pointer-events-none absolute bottom-2 right-2 h-10 w-10 opacity-90">
        <div className="absolute right-0 bottom-3 h-3 w-7 rounded-full bg-emerald-200/80 rotate-[18deg]" />
        <div className="absolute right-1 bottom-0 h-7 w-7 rounded-full bg-rose-200/70 blur-[0.2px]" />
        <div className="absolute right-4 bottom-2 h-2.5 w-2.5 rounded-full bg-pink-300/80" />
      </div>

      <style jsx>{`
        .elevated-text {
          text-shadow: 
            0 2px 10px rgba(0, 0, 0, 0.5),
            0 4px 20px rgba(0, 0, 0, 0.3),
            0 8px 40px rgba(0, 0, 0, 0.2),
            0 0 60px rgba(255, 255, 255, 0.1);
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.15),
            rgba(255, 255, 255, 0.05)
          );
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 1rem 2rem;
          border-radius: 16px;
          display: inline-block;
          margin: 0 auto;
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 
            0 10px 30px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </>
  );
}
