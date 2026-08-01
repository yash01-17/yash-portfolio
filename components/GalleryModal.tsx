"use client";

import { useEffect, useState } from "react";

const GALLERIES: Record<
  string,
  Array<{ url: string; image?: string }>
> = {
  reels: [
    {
      url: "https://www.instagram.com/reel/DT-JXgbChzc/",
      image: "/Image-124.jpg",
    },
    { url: "https://www.instagram.com/reel/DVL6AiJgcxz/" },
    { url: "https://www.instagram.com/reel/DPa6EGFjHCJ/" },
    { url: "https://www.instagram.com/reel/DTsaSlyjMpW/" },
  ],
  commercials: [
    { url: "https://www.instagram.com/reel/DCtlQX5ime9/" },
    { url: "https://www.instagram.com/reel/DCHAtcmPQFG/" },
    { url: "https://www.instagram.com/reel/DAa0dxLtnwJ/" },
    { url: "https://www.instagram.com/reel/DADxu3btVLH/" },
    { url: "https://www.instagram.com/reel/C_0O8_qNXnv/" },
  ],
  gaming: [
    { url: "https://www.instagram.com/reel/DX4KoostU4Z/" },
    { url: "https://www.instagram.com/reel/DVnTikRke4w/" },
  ],
};

export default function GalleryModal() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<Array<{ url: string; image?: string }>>(
    []
  );

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as string;
      setItems(GALLERIES[detail] || []);
      setOpen(true);
      document.body.style.overflow = "hidden";
    };
    window.addEventListener("open-gallery", handler);
    return () => window.removeEventListener("open-gallery", handler);
  }, []);

  const close = () => {
    setOpen(false);
    document.body.style.overflow = "";
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  if (!open) return null;

  return (
    <div
      className="gallery-modal active"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio gallery"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="gallery-content">
        <button
          className="gallery-close"
          aria-label="Close gallery"
          onClick={close}
        >
          &times;
        </button>
        <h3 style={{ marginBottom: 15, fontSize: 18, fontWeight: 600 }}>
          Portfolio Gallery
        </h3>
        <div className="gallery-grid">
          {items.map((item, i) =>
            item.image ? (
              <a
                key={i}
                className="gallery-item"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={`Reel ${i + 1}`}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 12,
                    display: "block",
                    objectFit: "cover",
                  }}
                />
              </a>
            ) : (
              <a
                key={i}
                className="gallery-item"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Reel {i + 1}
              </a>
            )
          )}
        </div>
      </div>
    </div>
  );
}
