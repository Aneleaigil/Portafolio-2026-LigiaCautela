import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Icon from "../../componentes-base/icon/Icon";
import PreFooter from "../../componentes-base/pre-footer/PreFooter";
import hero from "@/assets/images/gestion-casos/hero.png";
import cifras from "@/assets/images/gestion-casos/cifras.png";
import matriz from "@/assets/images/gestion-casos/matriz-arcoiris.png";
import hallazgos from "@/assets/images/gestion-casos/hallazgos.png";
import enfoqueAnterior from "@/assets/images/gestion-casos/enfoque-anterior.png";
import nuevoFlujo from "@/assets/images/gestion-casos/nuevo-flujo.png";
import priorizacion from "@/assets/images/gestion-casos/priorizacion.png";
import arquitectura from "@/assets/images/gestion-casos/arquitectura.png";
import { caso } from "./gestion.data";
import styles from "./GestionProject.module.css";

const imagenes: Record<string, StaticImageData> = {
  hero,
  cifras,
  matriz,
  hallazgos,
  viajeAntiguo: enfoqueAnterior,
  nuevoFlujo,
  priorizacion,
  arquitectura,
};

const p = caso.pasos;

function Step({ numero, nombre, titulo, id, children }: { numero: string; nombre: string; titulo: string; id: string; children: React.ReactNode }) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={styles.stepLabel}>
        <span className={styles.stepNumber}>{numero}</span>
        <span>{nombre}</span>
      </div>
      <h2 id={id} className={styles.sectionTitle}>
        {titulo}
      </h2>
      {children}
    </section>
  );
}

function Parrafos({ items }: { items: string[] }) {
  return (
    <>
      {items.map((t) => (
        <p key={t.slice(0, 40)} className={styles.body}>
          {t}
        </p>
      ))}
    </>
  );
}

function Lista({ items }: { items: { label: string; text: string }[] }) {
  return (
    <ul className={styles.labelList}>
      {items.map((item) => (
        <li key={item.label} className={styles.labelItem}>
          <strong>{item.label}:</strong> {item.text}
        </li>
      ))}
    </ul>
  );
}

export default function GestionProject() {
  return (
    <article className={styles.page}>
      <Link href="/productos-digitales" className={styles.back}>
        <Icon name="arrow-left" size={16} />
        {caso.volver}
      </Link>

      <ul className={styles.tags}>
        {caso.tags.map((tag) => (
          <li key={tag} className={styles.tag}>
            {tag}
          </li>
        ))}
      </ul>

      <header className={styles.header}>
        <h1 className={styles.title}>{caso.title}</h1>
        <p className={styles.description}>{caso.subtitle}</p>
      </header>

      <dl className={styles.meta}>
        {caso.meta.map((item) => (
          <div key={item.label} className={styles.metaItem}>
            <dt className={styles.metaLabel}>{item.label}</dt>
            <dd className={styles.metaValue}>{item.value}</dd>
          </div>
        ))}
      </dl>

      <Step numero={p.contexto.numero} nombre={p.contexto.nombre} titulo={p.contexto.titulo} id="contexto-titulo">
        <Parrafos items={p.contexto.parrafos} />
      </Step>

      <Step numero={p.empatizar.numero} nombre={p.empatizar.nombre} titulo={p.empatizar.titulo} id="empatizar-titulo">
        <Parrafos items={p.empatizar.parrafos} />
        <Lista items={p.empatizar.problemas} />
        <Image src={imagenes[p.empatizar.imagen]} alt={p.empatizar.imagenAlt} className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
      </Step>

      <Step numero={p.investigar.numero} nombre={p.investigar.nombre} titulo={p.investigar.titulo} id="investigar-titulo">
        <p className={styles.body}>{p.investigar.intro}</p>
        <div className={styles.twoCards}>
          {p.investigar.grupos.map((grupo) => (
            <div key={grupo.titulo} className={styles.card}>
              <h3 className={styles.subTitle}>{grupo.titulo}</h3>
              <Lista items={grupo.items} />
            </div>
          ))}
        </div>
        <div className={styles.stack}>
          <h3 className={styles.subTitle}>{p.investigar.conclusion.titulo}</h3>
          <ul className={styles.labelList}>
            {p.investigar.conclusion.items.map((item) => (
              <li key={item} className={styles.labelItem}>{item}</li>
            ))}
          </ul>
        </div>
        <div className={styles.journeyGrid}>
          {p.investigar.imagenes.map((img) => (
            <div key={img.key} className={styles.journeyItem}>
              <span className={styles.journeyTitle}>{img.alt}</span>
              <Image src={imagenes[img.key]} alt={img.alt} className={styles.journeyImage} sizes="(max-width: 900px) 100vw, 33vw" />
            </div>
          ))}
        </div>
      </Step>

      <Step numero={p.definir.numero} nombre={p.definir.nombre} titulo={p.definir.titulo} id="definir-titulo">
        <p className={styles.insight}>{p.definir.insight}</p>
        <Parrafos items={p.definir.parrafos} />
      </Step>

      <Step numero={p.idear.numero} nombre={p.idear.nombre} titulo={p.idear.titulo} id="idear-titulo">
        <div className={styles.twoCards}>
          {p.idear.tarjetas.map((t) => (
            <div key={t.estado} className={`${styles.card} ${t.tone === "nuevo" ? styles.cardNuevo : ""}`}>
              <span className={styles.estado}>{t.estado}</span>
              <h3 className={styles.subTitle}>{t.titulo}</h3>
              <ul className={styles.labelList}>
                {t.items.map((item) => (
                  <li key={item} className={styles.labelItem}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <h3 className={styles.subTitle}>{p.idear.tituloViaje}</h3>
        <Image src={imagenes[p.idear.imagen]} alt={p.idear.imagenAlt} className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
        <div className={styles.threeCards}>
          {p.idear.beneficios.map((b) => (
            <div key={b.label} className={styles.whiteCard}>
              <h3 className={styles.subTitle}>{b.label}</h3>
              <p className={styles.cardText}>{b.text}</p>
            </div>
          ))}
        </div>
        <p className={styles.body}>{p.idear.cierre}</p>
      </Step>

      <Step numero={p.priorizar.numero} nombre={p.priorizar.nombre} titulo={p.priorizar.titulo} id="priorizar-titulo">
        <Parrafos items={p.priorizar.parrafos} />
        <Image src={imagenes[p.priorizar.imagen]} alt={p.priorizar.imagenAlt} className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
      </Step>

      <Step numero={p.prototipar.numero} nombre={p.prototipar.nombre} titulo={p.prototipar.titulo} id="prototipar-titulo">
        <Parrafos items={p.prototipar.parrafos} />
        <Image src={imagenes[p.prototipar.imagen]} alt={p.prototipar.imagenAlt} className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
      </Step>

      <Step numero={p.testear.numero} nombre={p.testear.nombre} titulo={p.testear.titulo} id="testear-titulo">
        <Parrafos items={p.testear.parrafos} />
        <div className={styles.twoCards}>
          <div className={styles.card}>
            <h3 className={styles.subTitle}>Metodología</h3>
            <Lista items={p.testear.metodologia} />
          </div>
          <div className={styles.card}>
            <h3 className={styles.subTitle}>Resultados</h3>
            <ul className={styles.labelList}>
              {p.testear.resultados.map((item) => (
                <li key={item} className={styles.labelItem}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.stack}>
          <h3 className={styles.subTitle}>{p.testear.conclusion.titulo}</h3>
          <ul className={styles.labelList}>
            {p.testear.conclusion.items.map((item) => (
              <li key={item} className={styles.labelItem}>{item}</li>
            ))}
          </ul>
          <p className={styles.body}>{p.testear.conclusion.cierre}</p>
        </div>
      </Step>

      <Step numero={p.solucion.numero} nombre={p.solucion.nombre} titulo={p.solucion.titulo} id="solucion-titulo">
        <Parrafos items={p.solucion.parrafos} />
        <Image src={imagenes[p.solucion.imagen]} alt={p.solucion.imagenAlt} className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
      </Step>

      <PreFooter />
    </article>
  );
}
