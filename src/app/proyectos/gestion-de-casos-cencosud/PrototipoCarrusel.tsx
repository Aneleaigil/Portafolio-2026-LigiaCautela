"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import styles from "./PrototipoCarrusel.module.css";

type Item = { src: StaticImageData; alt: string };

/**
 * Carrusel de tres pantallas: una grande en el centro y dos pequeñas a los lados.
 * Cada INTERVALO ms la siguiente pantalla pasa al centro y la que estaba ahí
 * ocupa la posición de la que llegó, en tamaño pequeño.
 */
const INTERVALO = 7000;

export default function PrototipoCarrusel({ items }: { items: Item[] }) {
  // slots[posición] = índice de la pantalla. Posiciones: 0 izquierda, 1 centro, 2 derecha.
  const [slots, setSlots] = useState<number[]>([1, 0, 2]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setSlots((prev) => {
        const siguiente = (prev[1] + 1) % items.length;
        const origen = prev.indexOf(siguiente);
        const copia = [...prev];
        [copia[1], copia[origen]] = [copia[origen], copia[1]];
        return copia;
      });
    }, INTERVALO);
    return () => clearInterval(id);
  }, [items.length]);

  const clases = [styles.izquierda, styles.centro, styles.derecha];

  return (
    <div className={styles.carrusel}>
      {items.map((item, i) => (
        <Image
          key={item.alt}
          src={item.src}
          alt={item.alt}
          className={`${styles.pantalla} ${clases[slots.indexOf(i)]}`}
          sizes="(max-width: 900px) 60vw, 50vw"
        />
      ))}
    </div>
  );
}
