/**
 * Orden fijo de los metadatos de todas las páginas de caso:
 * empresa, cliente, año, mi rol, plataforma, herramientas.
 * "Consultora" ocupa el lugar de empresa y "Periodo" el de año.
 */
export type MetaItem = { label: string; value: string };

const ORDEN = ["empresa", "consultora", "cliente", "año", "periodo", "mi rol", "plataforma", "herramientas"];

function rango(label: string): number {
  const i = ORDEN.indexOf(label.trim().toLowerCase());
  return i === -1 ? ORDEN.length : i;
}

export function orderMeta<T extends MetaItem>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => rango(a.label) - rango(b.label));
}
