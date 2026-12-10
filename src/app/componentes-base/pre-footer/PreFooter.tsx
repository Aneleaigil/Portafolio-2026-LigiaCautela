"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./PreFooter.module.css";

const links = [
  { label: "Ir al inicio", href: "/" },
  { label: "Ir a Sello de la Leña", href: "/proyectos/sello-calidad-lena" },
  { label: "Ir a Trabajos en Obras", href: "/proyectos/portal-empleos-cchc" },
  { label: "Ir a tótem", href: "/proyectos/totem-caja-los-andes" },
  { label: "Ir a Proyecto Bci", href: "/proyectos/bci" },
  { label: "Ir a mis casos", href: "/proyectos/gestion-de-casos-cencosud" },
];

/** Enlaces de navegación entre proyectos, justo encima del footer de contacto. No muestra el enlace de la vista actual. */
export default function PreFooter() {
  const pathname = usePathname();
  const visibleLinks = links.filter((link) => link.href !== pathname);

  return (
    <nav className={styles.preFooter} aria-label="Navegación entre proyectos">
      <ul className={styles.list}>
        {visibleLinks.map((link) => (
          <li key={link.label}>
            <Link className={styles.link} href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
