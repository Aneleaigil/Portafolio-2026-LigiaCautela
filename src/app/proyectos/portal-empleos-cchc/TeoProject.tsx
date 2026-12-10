import Image from "next/image";
import ZoomImage from "../../componentes-base/zoom-image/ZoomImage";
import hero from "@/assets/images/teo/hero.png";
import sitemap from "@/assets/images/teo/sitemap.png";
import empresaAsIs from "@/assets/images/teo/empresa-as-is.png";
import empresaToBe from "@/assets/images/teo/empresa-to-be.png";
import candidatoRegistro from "@/assets/images/teo/candidato-registro.png";
import bnePlataforma from "@/assets/images/teo/bne-plataforma.png";
import { caso } from "./teo.data";
import PreFooter from "../../componentes-base/pre-footer/PreFooter";
import styles from "./TeoProject.module.css";
import { orderMeta } from "../../componentes-base/case-meta/orderMeta";

export default function TeoProject() {
  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{caso.title}</h1>
      </header>

      <dl className={styles.meta}>
        {orderMeta(caso.meta).map((item) => (
          <div key={item.label} className={styles.metaItem}>
            <dt className={styles.metaLabel}>{item.label}</dt>
            <dd className={styles.metaValue}>{item.value}</dd>
          </div>
        ))}
      </dl>

      <Image src={hero} alt="Pantallas de la nueva plataforma Trabajos en Obra en teléfono" className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />

      <section className={styles.problematica} aria-labelledby="problematica-titulo">
        <div className={styles.stack}>
          <h2 id="problematica-titulo" className={styles.sectionTitle}>
            {caso.problematica.title}
          </h2>
          {caso.problematica.paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className={styles.body}>
              {p}
            </p>
          ))}
        </div>
        <Image src={bnePlataforma} alt="Plataforma de ofertas de empleo de bne.cl" className={styles.sideImage} sizes="(max-width: 900px) 100vw, 50vw" />
      </section>

      <section className={styles.section} aria-labelledby="objetivos-titulo">
        <h2 id="objetivos-titulo" className={styles.sectionTitle}>
          {caso.objetivos.title}
        </h2>
        <div className={styles.twoCols}>
          <div className={styles.mutedCard}>
            <h3 className={styles.cardTitle}>Objetivos</h3>
            <p className={styles.cardText}>{caso.objetivos.intro}</p>
            <ul className={styles.list}>
              {caso.objetivos.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.cardText}>{caso.objetivos.cierre}</p>
          </div>
          <div className={styles.navyCard}>
            <h3 className={styles.cardTitleLight}>{caso.objetivos.solucionTitle}</h3>
            <p className={styles.cardTextLight}>{caso.objetivos.solucion}</p>
          </div>
        </div>
      </section>

      <section className={styles.contribucion} aria-labelledby="contribucion-titulo">
        <h2 id="contribucion-titulo" className={styles.contribucionTitle}>
          {caso.contribucion.title}
        </h2>
        <p className={styles.body}>{caso.contribucion.intro}</p>
        <div className={styles.threeCards}>
          {caso.contribucion.items.map((item, i) => (
            <div key={item} className={styles.whiteCard}>
              <span className={styles.cardNumber}>{String(i + 1).padStart(2, "0")}</span>
              <p className={styles.cardText}>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="sitemap-titulo">
        <h2 id="sitemap-titulo" className={styles.sectionTitle}>
          {caso.sitemap.title}
        </h2>

        <div className={styles.stack}>
          <h3 className={styles.subTitle}>{caso.sitemap.subtitle}</h3>
          <Image src={sitemap} alt="Sitemap del sitio privado del portal trabajadores" className={styles.bordered} sizes="(max-width: 900px) 100vw, 1200px" />
        </div>

        <div className={styles.stack}>
          <h3 className={styles.subTitle}>{caso.sitemap.registroEmpresa}</h3>
          <div className={styles.twoCols}>
            <div className={styles.stack}>
              <span className={styles.label}>AS IS</span>
              <ZoomImage src={empresaAsIs} alt="Flujo As Is del registro de empresa" className={styles.bordered} sizes="(max-width: 900px) 100vw, 600px" zoomWidth="100%" />
            </div>
            <div className={styles.stack}>
              <span className={styles.label}>TO BE</span>
              <ZoomImage src={empresaToBe} alt="Flujo To Be del registro de empresa" className={styles.bordered} sizes="(max-width: 900px) 100vw, 600px" zoomWidth="100%" />
            </div>
          </div>
        </div>

        <div className={styles.stack}>
          <h3 className={styles.subTitle}>{caso.sitemap.registroCandidato}</h3>
          <span className={styles.label}>{caso.sitemap.candidatoNota}</span>
          <Image src={candidatoRegistro} alt="Flujo To Be del perfil de usuario" className={styles.bordered} sizes="(max-width: 900px) 100vw, 1200px" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="viajes-titulo">
        <h2 id="viajes-titulo" className={styles.viajesTitle}>
          {caso.viajes.title}
        </h2>

        {caso.viajes.filas.map((fila) => (
          <div key={fila.titulo} className={`${styles.row} ${fila.mediaPos === "izquierda" ? styles.mediaLeft : styles.mediaRight}`}>
            <h3 className={styles.rowTitle}>{fila.titulo}</h3>
            <video className={styles.rowMedia} src={`/videos/teo/${fila.video}`} autoPlay muted loop playsInline controls aria-label={fila.titulo} />
            <div className={styles.rowBody}>
              <p className={styles.body}>{fila.texto}</p>
              {"extra" in fila && fila.extra && <p className={styles.body}>{fila.extra}</p>}
              {"items" in fila && fila.items && (
                <ul className={styles.list}>
                  {fila.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </section>

      <PreFooter />
    </article>
  );
}
