"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import Icon from "../icon/Icon";
import styles from "./ZoomImage.module.css";

type ZoomImageProps = {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
};

/** Imagen que se muestra en grande al hacer clic. Se cierra con clic fuera, botón o Escape. */
export default function ZoomImage({ src, alt, className, sizes }: ZoomImageProps) {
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
        <Image src={src} alt={alt} className={className} sizes={sizes} />
      </button>

      {open && (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
          <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Cerrar">
            <Icon name="close" size={24} />
          </button>
          <Image src={src} alt={alt} className={styles.zoomed} sizes="100vw" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
