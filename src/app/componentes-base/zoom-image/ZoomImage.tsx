"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import Icon from "../icon/Icon";
import styles from "./ZoomImage.module.css";

type ZoomImageProps = {
  src: StaticImageData | string;
  alt: string;
  className?: string;
  sizes?: string;
  /** Requeridos cuando src es una ruta de archivo (por ejemplo un SVG en public/) */
  width?: number;
  height?: number;
  /** Ancho de la imagen ampliada (px o %); si se indica, el zoom se recorre con scroll */
  zoomWidth?: number | string;
};

/** Imagen que se muestra en grande al hacer clic. Se cierra con clic fuera, botón o Escape. */
export default function ZoomImage({ src, alt, className, sizes, width, height, zoomWidth }: ZoomImageProps) {
  const fileProps = typeof src === "string" ? { width: width ?? 1, height: height ?? 1, unoptimized: true } : {};
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" className={styles.trigger} onClick={() => setOpen(true)} aria-label={`Ampliar: ${alt}`}>
        <Image src={src} alt={alt} className={className} sizes={sizes} {...fileProps} />
      </button>

      {open && (
        <div
          className={`${styles.overlay} ${zoomWidth ? styles.overlayScroll : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Cerrar">
            <Icon name="close" size={24} />
          </button>
          <Image
            src={src}
            alt={alt}
            className={zoomWidth ? styles.zoomedGrande : styles.zoomed}
            style={zoomWidth ? { width: typeof zoomWidth === "number" ? `${zoomWidth}px` : zoomWidth } : undefined}
            sizes="100vw"
            onClick={(e) => e.stopPropagation()}
            {...fileProps}
          />
        </div>
      )}
    </>
  );
}
