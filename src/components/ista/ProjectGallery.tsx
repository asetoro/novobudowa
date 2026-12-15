"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Chevron, Close } from "@/components/icons";
import type { Locale } from "./parts";

const ZOOM_SCALE = 2.2;

const digits = (n: number, locale: Locale) => {
  const value = String(n).padStart(2, "0");
  if (locale !== "fa") return value;
  return value.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
};

export default function ProjectGallery({
  images,
  locale,
  label = "",
}: {
  images: string[];
  locale: Locale;
  label?: string;
}) {
  const fa = locale === "fa";
  const [index, setIndex] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const frameRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const drag = useRef<{ id: number; x: number; y: number; px: number; py: number } | null>(null);
  const justDragged = useRef(false);

  const reset = () => {
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    setDragging(false);
    drag.current = null;
    justDragged.current = false;
  };

  const openAt = (i: number, trigger: HTMLButtonElement | null) => {
    lastTrigger.current = trigger;
    reset();
    setIndex(i);
    setOpen(true);
  };

  const close = useCallback(() => setOpen(false), []);

  const step = useCallback(
    (dir: number) => {
      reset();
      setIndex((current) => (current === null ? current : (current + dir + images.length) % images.length));
    },
    [images.length],
  );

  useEffect(() => {
    document.body.classList.toggle("zoom-open", open);
    window.dispatchEvent(new CustomEvent("nb:overlay", { detail: open }));
    if (!open) {
      document.body.classList.remove("zoom-open");
      return;
    }
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      } else if (event.key === "ArrowRight") {
        step(document.documentElement.dir === "rtl" ? -1 : 1);
      } else if (event.key === "ArrowLeft") {
        step(document.documentElement.dir === "rtl" ? 1 : -1);
      } else if (event.key === "Tab") {
        const layer = closeRef.current?.closest(".zoom-layer");
        const focusables = layer ? Array.from(layer.querySelectorAll<HTMLButtonElement>("button")) : [];
        if (!focusables.length) return;
        event.preventDefault();
        const current = focusables.indexOf(document.activeElement as HTMLButtonElement);
        const offset = event.shiftKey ? -1 : 1;
        focusables[(current + offset + focusables.length) % focusables.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("zoom-open");
    };
  }, [open, close, step]);

  useEffect(() => {
    if (!open) lastTrigger.current?.focus({ preventScroll: true });
  }, [open]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, px: pan.x, py: pan.y };
    justDragged.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) justDragged.current = true;

    const frame = frameRef.current;
    const maxX = frame ? (frame.offsetWidth * (ZOOM_SCALE - 1)) / 2 : Infinity;
    const maxY = frame ? (frame.offsetHeight * (ZOOM_SCALE - 1)) / 2 : Infinity;
    setPan({
      x: Math.max(-maxX, Math.min(maxX, d.px + dx)),
      y: Math.max(-maxY, Math.min(maxY, d.py + dy)),
    });
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current && drag.current.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
  };

  const toggleZoom = () => {
    if (justDragged.current) {
      justDragged.current = false;
      return;
    }
    if (zoomed) {
      setPan({ x: 0, y: 0 });
      setZoomed(false);
    } else {
      setZoomed(true);
    }
  };

  return (
    <>
      <div className="pc-gallery__grid">
        {images.map((src, i) => (
          <button
            type="button"
            className={`pc-gallery__item pc-gallery__item--${i + 1}`}
            key={src}
            onClick={(event) => openAt(i, event.currentTarget)}
            aria-label={fa ? "بزرگ‌نمایی تصویر" : "Enlarge image"}
            aria-haspopup="dialog"
          >
            <Image
              src={src}
              alt={
                label
                  ? `${label} — ${fa ? "تصویر" : "gallery image"} ${i + 1}`
                  : ""
              }
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
              className="pc-gallery__image"
            />
          </button>
        ))}
      </div>

      <div
        className={`zoom-layer ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-label={fa ? "گالری تصاویر پروژه" : "Project image gallery"}
        data-lenis-prevent
      >
        <div className="zoom-layer__bar">
          <span className="zoom-layer__count">
            {index === null ? "" : `${digits(index + 1, locale)} / ${digits(images.length, locale)}`}
          </span>
          <button
            type="button"
            className="zoom-layer__close"
            ref={closeRef}
            onClick={close}
            aria-label={fa ? "بستن" : "Close"}
            tabIndex={open ? 0 : -1}
          >
            <Close />
          </button>
        </div>

        <div className="zoom-layer__stage" onClick={close}>
          <div
            className={`zoom-layer__frame ${zoomed ? "is-zoomed" : ""} ${dragging ? "is-dragging" : ""}`}
            ref={frameRef}
            onClick={(event) => {
              event.stopPropagation();
              toggleZoom();
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomed ? ZOOM_SCALE : 1})` }}
          >
            {index !== null && (
              <Image
                src={images[index]}
                alt={
                  label
                    ? `${label} — ${fa ? "تصویر" : "gallery image"} ${index + 1}`
                    : ""
                }
                fill
                sizes="100vw"
                draggable={false}
                className={`zoom-layer__image ${zoomed ? "is-zoomed" : ""}`}
              />
            )}
          </div>
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="zoom-layer__nav zoom-layer__nav--prev"
              onClick={() => step(-1)}
              tabIndex={open ? 0 : -1}
              aria-label={fa ? "تصویر قبلی" : "Previous image"}
            >
              <Chevron />
            </button>
            <button
              type="button"
              className="zoom-layer__nav zoom-layer__nav--next"
              onClick={() => step(1)}
              tabIndex={open ? 0 : -1}
              aria-label={fa ? "تصویر بعدی" : "Next image"}
            >
              <Chevron />
            </button>
          </>
        )}
      </div>
    </>
  );
}
