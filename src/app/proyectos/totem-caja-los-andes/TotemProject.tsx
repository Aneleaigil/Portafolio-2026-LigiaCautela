import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Icon from "../../componentes-base/icon/Icon";
import ZoomImage from "../../componentes-base/zoom-image/ZoomImage";
import hero from "@/assets/images/totem/hero-70.png";
import opiniones from "@/assets/images/totem/opiniones.png";
import maze from "@/assets/images/totem/maze-mapa-calor.png";
import fotoSofia from "@/assets/images/totem/foto-sofia.png";
import fotoMaria from "@/assets/images/totem/foto-maria.png";
import fotoJuan from "@/assets/images/totem/foto-juan.png";
import fotoJuliana from "@/assets/images/totem/foto-juliana.png";
import { caso } from "./totem.data";
import styles from "./TotemProject.module.css";
import PreFooter from "../../componentes-base/pre-footer/PreFooter";
import { orderMeta } from "../../componentes-base/case-meta/orderMeta";

const investigacionImages: Record<string, StaticImageData> = {
  opiniones,
  maze,
};

/** Flujo de login antiguo y nuevo (SVG vectorial en public/) */
const loginFlow = "/images/totem/flujo-antiguo-y-nuevo.svg";

const fotos: Record<string, StaticImageData> = {
  sofia: fotoSofia,
  maria: fotoMaria,
  juan: fotoJuan,
  juliana: fotoJuliana,
};

/** Medios de cada rediseño: videos (MP4) y GIF animados en public/ */
const contribucionMedia: Record<string, { type: "video" | "gif"; src: string }> = {
  ingreso: { type: "video", src: "/videos/totem/ingreso.mp4" },
  home: { type: "gif", src: "/images/totem/home.gif" },
  licencias: { type: "gif", src: "/images/totem/licencias-home.gif" },
  asignacion: { type: "video", src: "/videos/totem/asignacion.mp4" },
};

const toneByEtapa = ["blue", "green", "orange", "pink"] as const;

export default function TotemProject() {
  return (
    <article className={styles.page}>
      <Link href="/productos-digitales" className={styles.back}>
        <Icon name="arrow-left" size={16} />
        {caso.volver}
      </Link>

      <header className={styles.header}>
        <h1 className={styles.title}>
          {caso.titleLines.map((line) => (
            <span key={line} className={styles.titleLine}>

              {line}
            </span>
          ))}
        </h1>
      </header>

      <dl className={styles.meta}>
        {orderMeta(caso.meta).map((item) => (
          <div key={item.label} className={styles.metaItem}>
            <dt className={styles.metaLabel}>{item.label}</dt>
            <dd className={styles.metaValue}>{item.value}</dd>
          </div>
        ))}
      </dl>

      <section className={styles.contexto} aria-labelledby="contexto-titulo">
        <div className={styles.contextoGrid}>
          <div className={styles.stack}>
            <h2 id="contexto-titulo" className={styles.sectionTitle}>
              {caso.contexto.title}
            </h2>
            {caso.contexto.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className={styles.body}>
                {p}
              </p>
            ))}
            <ul className={styles.pantallaList}>
              {caso.contexto.flujos.map((flujo) => (
                <li key={flujo}>{flujo}</li>
              ))}
            </ul>
          </div>
          <Image src={hero} alt="Tótem de autoservicio de Caja Los Andes" className={styles.heroTotem} sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="investigacion-titulo">
        <div className={styles.investigacionGrid}>
          <div className={styles.stack}>
            <h2 id="investigacion-titulo" className={styles.sectionTitle}>
              {caso.investigacion.title}
            </h2>
            {caso.investigacion.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className={styles.body}>
                {p}
              </p>
            ))}
          </div>
          {caso.investigacion.imagenes
            .filter((img) => img.key === "loginComparacion")
            .map((img) => (
              <div key={img.key} className={styles.journeyItem}>
                <ZoomImage src={loginFlow} width={10541} height={7516} alt={img.alt} className={styles.journeyImage} sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
            ))}
        </div>
        <div className={styles.journeyGrid}>
          {caso.investigacion.imagenes
            .filter((img) => img.key !== "loginComparacion")
            .map((img) => (
              <div key={img.key} className={styles.journeyItem}>
                <span className={styles.journeyTitle}>{img.alt}</span>
                <Image src={investigacionImages[img.key]} alt={img.alt} className={styles.journeyImage} sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
            ))}
        </div>
      </section>

      <section className={styles.testimonios} aria-labelledby="comentarios-titulo">
        <h2 id="comentarios-titulo" className={styles.sectionTitle}>
          {caso.comentarios.title}
        </h2>
        <div className={styles.testimoniosGrid}>
          {caso.comentarios.personas.map((persona) => (
            <figure key={persona.name} className={styles.quoteCard}>
              <div className={styles.person}>
                <Image src={fotos[persona.foto]} alt={`Foto de ${persona.name}`} className={styles.quoteFoto} sizes="56px" />
                <div className={styles.personText}>
                  <span className={styles.personName}>{persona.name}</span>
                </div>
              </div>
              <blockquote className={styles.quote}>{persona.quote}</blockquote>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.rol} aria-labelledby="contribucion-titulo">
        <div className={styles.rolHead}>
          <span className={styles.rolChip}>{caso.contribucion.title}</span>
          <h2 id="contribucion-titulo" className={styles.sectionTitle}>
            Nuevas experiencias de viaje para el tótem
          </h2>
          <p className={styles.body}>{caso.contribucion.intro}</p>
        </div>

        <ul className={styles.pantallaList}>
          {caso.contribucion.viajes.map((viaje) => (
            <li key={viaje}>{viaje}</li>
          ))}
        </ul>

        <div className={styles.rolGrid}>
          {caso.contribucion.etapas.map((etapa, i) => {
            const tone = toneByEtapa[i];
            return (
              <div key={etapa.title} className={`${styles.rolCard} ${styles[`border${capitalize(tone)}`]}`}>
                <h3 className={styles.rolTitle}>{etapa.title}</h3>
                                {contribucionMedia[etapa.imagen] &&
                  (contribucionMedia[etapa.imagen].type === "video" ? (
                    <video
                      className={styles.cardImage}
                      src={contribucionMedia[etapa.imagen].src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      aria-label={etapa.title}
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={styles.cardImage} src={contribucionMedia[etapa.imagen].src} alt={etapa.title} />
                  ))}
                <ul className={styles.rolList}>
                  {etapa.items.map((item) => (
                    <li key={item} className={styles.rolItem}>
                      <span className={`${styles.bullet} ${styles[`bullet${capitalize(tone)}`]}`} aria-hidden="true" />
                      <span className={styles.rolItemTitle}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className={styles.challenge} aria-label="Resumen">
        <span className={styles.challengeLabel}>EN RESUMEN</span>
        <p className={styles.challengeText}>{caso.contribucion.resumen}</p>
      </section>
          <PreFooter />
    </article>
  );
}

function capitalize(tone: string): string {
  return tone.charAt(0).toUpperCase() + tone.slice(1);
}
