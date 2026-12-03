import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Icon from "../../componentes-base/icon/Icon";
import PreFooter from "../../componentes-base/pre-footer/PreFooter";
import hero from "@/assets/images/gestion-casos/hero.png";
import cifras from "@/assets/images/gestion-casos/cifras.png";
import matriz from "@/assets/images/gestion-casos/matriz-arcoiris.png";
import hallazgos from "@/assets/images/gestion-casos/hallazgos.png";
import deseables from "@/assets/images/gestion-casos/deseables.png";
import enfoque from "@/assets/images/gestion-casos/enfoque-anterior.png";
import nuevoFlujo from "@/assets/images/gestion-casos/nuevo-flujo.png";
import arquitectura from "@/assets/images/gestion-casos/arquitectura.png";
import priorizacion from "@/assets/images/gestion-casos/priorizacion.png";
import { caso } from "./gestion.data";
import styles from "./GestionProject.module.css";

const investigacionImages: Record<string, StaticImageData> = { matriz, hallazgos, deseables };
const tarjetaImages: Record<string, StaticImageData> = { enfoque, nuevo: nuevoFlujo };

export default function GestionProject() {
  return (
    <article className={styles.page}>
      <Link href="/productos-digitales" className={styles.back}>
        <Icon name="arrow-left" size={16} />
        {caso.volver}
      </Link>

      <header className={styles.header}>
        <h1 className={styles.title}>{caso.title}</h1>
      </header>

      <dl className={styles.meta}>
        {caso.meta.map((item) => (
          <div key={item.label} className={styles.metaItem}>
            <dt className={styles.metaLabel}>{item.label}</dt>
            <dd className={styles.metaValue}>{item.value}</dd>
          </div>
        ))}
      </dl>

      <Image src={hero} alt="Sistema vista operador: pantalla de mis casos" className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />

      <section className={styles.contexto} aria-labelledby="contexto-titulo">
        <div className={styles.stack}>
          <h2 id="contexto-titulo" className={styles.sectionTitle}>{caso.contexto.title}</h2>
          {caso.contexto.paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className={styles.body}>{p}</p>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="desafio-titulo">
        <div className={styles.contextoGrid}>
          <div className={styles.stack}>
            <h2 id="desafio-titulo" className={styles.subTitle}>{caso.contexto.desafioTitle}</h2>
            {caso.contexto.desafioParagraphs.map((p) => (
              <p key={p.slice(0, 40)} className={styles.body}>{p}</p>
            ))}
            <ul className={styles.labelList}>
              {caso.contexto.problemas.map((item) => (
                <li key={item.label} className={styles.labelItem}>
                  <strong>{item.label}:</strong> {item.text}
                </li>
              ))}
            </ul>
            <p className={styles.body}>{caso.contexto.solucion}</p>
          </div>
          <Image src={cifras} alt="Cifras generales que sustentan la problemática" className={styles.contextoImage} sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="investigacion-titulo">
        <div className={styles.stack}>
          <h2 id="investigacion-titulo" className={styles.sectionTitle}>{caso.investigacion.title}</h2>
          <p className={styles.body}>{caso.investigacion.intro}</p>
        </div>
        <div className={styles.twoCards}>
          <div className={styles.card}>
            <h3 className={styles.subTitle}>{caso.investigacion.ejecutivos.title}</h3>
            <ul className={styles.labelList}>
              {caso.investigacion.ejecutivos.items.map((item) => (
                <li key={item.label} className={styles.labelItem}><strong>{item.label}:</strong> {item.text}</li>
              ))}
            </ul>
          </div>
          <div className={styles.card}>
            <h3 className={styles.subTitle}>{caso.investigacion.stakeholders.title}</h3>
            <ul className={styles.labelList}>
              {caso.investigacion.stakeholders.items.map((item) => (
                <li key={item.label} className={styles.labelItem}><strong>{item.label}:</strong> {item.text}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.stack}>
          <h3 className={styles.subTitle}>{caso.investigacion.conclusion.title}</h3>
          <ul className={styles.labelList}>
            {caso.investigacion.conclusion.items.map((item) => (
              <li key={item} className={styles.labelItem}>{item}</li>
            ))}
          </ul>
          <p className={styles.body}>{caso.investigacion.conclusion.cierre}</p>
        </div>
        <div className={styles.journeyGrid}>
          {caso.investigacion.imagenes.map((img) => (
            <div key={img.key} className={styles.journeyItem}>
              <span className={styles.journeyTitle}>{img.alt}</span>
              <Image src={investigacionImages[img.key]} alt={img.alt} className={styles.journeyImage} sizes="(max-width: 900px) 100vw, 33vw" />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="simplificacion-titulo">
        <h2 id="simplificacion-titulo" className={styles.sectionTitle}>{caso.simplificacion.title}</h2>
        <div className={styles.twoCards}>
          {caso.simplificacion.tarjetas.map((t) => (
            <div key={t.estado} className={`${styles.card} ${t.tone === "nuevo" ? styles.cardNuevo : styles.cardAnterior}`}>
              <span className={styles.estado}>{t.estado}</span>
              <h3 className={styles.subTitle}>{t.titulo}</h3>
              <ul className={styles.labelList}>
                {t.items.map((item) => (
                  <li key={item} className={styles.labelItem}>{item}</li>
                ))}
              </ul>
              <Image src={tarjetaImages[t.imagen]} alt={t.titulo} className={styles.cardImage} sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
          ))}
        </div>
        <div className={styles.stack}>
          <h3 className={styles.subTitle}>{caso.simplificacion.beneficiosTitle}</h3>
          <ul className={styles.labelList}>
            {caso.simplificacion.beneficios.map((item) => (
              <li key={item.label} className={styles.labelItem}><strong>{item.label}:</strong> {item.text}</li>
            ))}
          </ul>
          <p className={styles.body}>{caso.simplificacion.cierre}</p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="arquitectura-titulo">
        <div className={styles.stack}>
          <h2 id="arquitectura-titulo" className={styles.sectionTitle}>{caso.arquitectura.title}</h2>
          <p className={styles.body}>{caso.arquitectura.description}</p>
        </div>
        <Image src={arquitectura} alt="Mapa del sitio con las funciones priorizadas para el MVP" className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
        <Image src={priorizacion} alt="Tablero de priorización de funciones del MVP" className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
      </section>

      <section className={styles.section} aria-labelledby="usabilidad-titulo">
        <div className={styles.stack}>
          <h2 id="usabilidad-titulo" className={styles.sectionTitle}>{caso.usabilidad.title}</h2>
          <p className={styles.body}>{caso.usabilidad.description}</p>
        </div>
        <div className={styles.twoCards}>
          <div className={styles.card}>
            <h3 className={styles.subTitle}>Metodología</h3>
            <p className={styles.labelItem}><strong>Plataforma:</strong> {caso.usabilidad.metodologia.plataforma}</p>
            <p className={styles.labelItem}><strong>Protocolo:</strong></p>
            <ul className={styles.labelList}>
              {caso.usabilidad.metodologia.protocolo.map((item) => (
                <li key={item} className={styles.labelItem}>{item}</li>
              ))}
            </ul>
            <p className={styles.labelItem}><strong>Tareas:</strong></p>
            <ul className={styles.labelList}>
              {caso.usabilidad.metodologia.tareas.map((item) => (
                <li key={item} className={styles.labelItem}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={styles.card}>
            <h3 className={styles.subTitle}>Resultados</h3>
            <ul className={styles.labelList}>
              {caso.usabilidad.resultados.map((item) => (
                <li key={item} className={styles.labelItem}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.stack}>
          <h3 className={styles.subTitle}>{caso.usabilidad.conclusion.title}</h3>
          <ul className={styles.labelList}>
            {caso.usabilidad.conclusion.items.map((item) => (
              <li key={item} className={styles.labelItem}>{item}</li>
            ))}
          </ul>
          <p className={styles.body}>{caso.usabilidad.conclusion.cierre}</p>
        </div>
      </section>

      <PreFooter />
    </article>
  );
}
