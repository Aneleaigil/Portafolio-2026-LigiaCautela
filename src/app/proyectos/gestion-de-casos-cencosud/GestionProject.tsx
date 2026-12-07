import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Icon from "../../componentes-base/icon/Icon";
import PreFooter from "../../componentes-base/pre-footer/PreFooter";
import ZoomImage from "../../componentes-base/zoom-image/ZoomImage";
import hero from "@/assets/images/gestion-casos/hero.png";
import cifras from "@/assets/images/gestion-casos/cifras.png";
import viajeAntiguo from "@/assets/images/gestion-casos/enfoque-anterior.png";
import nuevoFlujo from "@/assets/images/gestion-casos/nuevo-flujo.png";
import arquitectura from "@/assets/images/gestion-casos/arquitectura.png";
import prototipo1 from "@/assets/images/gestion-casos/prototipo-1.png";
import prototipo2 from "@/assets/images/gestion-casos/prototipo-2.png";
import prototipo3 from "@/assets/images/gestion-casos/prototipo-3.png";
import ilustracionEntrevista from "@/assets/images/gestion-casos/ilustracion-entrevista.png";
import { caso } from "./gestion.data";
import styles from "./GestionProject.module.css";

const imagenes: Record<string, StaticImageData> = { hero, cifras, viajeAntiguo, nuevoFlujo, arquitectura };

const p = caso.pasos;

function Encabezado({ numero, nombre, titulo, id }: { numero: string; nombre: string; titulo: string; id: string }) {
  return (
    <div className={styles.encabezado}>
      <span className={styles.stepLabel}>
        {numero} · {nombre}
      </span>
      <h2 id={id} className={styles.sectionTitle}>
        {titulo}
      </h2>
    </div>
  );
}

function Parrafos({ items, className }: { items: string[]; className?: string }) {
  return (
    <>
      {items.map((t) => (
        <p key={t.slice(0, 40)} className={className ?? styles.body}>
          {t}
        </p>
      ))}
    </>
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
        {caso.tags.map((tag, i) => (
          <li key={tag} className={`${styles.tag} ${i === 0 ? styles.tagActive : ""}`}>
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

      <section className={styles.contextoPaso} aria-labelledby="contexto-titulo">
        <div className={styles.stack}>
          <Encabezado numero={p.contexto.numero} nombre={p.contexto.nombre} titulo={p.contexto.titulo} id="contexto-titulo" />
          <Parrafos items={p.contexto.parrafos} />
        </div>
        <Image src={imagenes[p.contexto.imagen]} alt={p.contexto.imagenAlt} className={styles.sideImage} sizes="(max-width: 900px) 100vw, 50vw" />
      </section>

      <section className={styles.section} aria-labelledby="empatizar-titulo">
        <Encabezado numero={p.empatizar.numero} nombre={p.empatizar.nombre} titulo={p.empatizar.titulo} id="empatizar-titulo" />
        <Parrafos items={p.empatizar.parrafos} />
        <div className={styles.threeCards}>
          {p.empatizar.problemas.map((item) => (
            <div key={item.label} className={styles.softCard}>
              <h3 className={styles.subTitle}>{item.label}</h3>
              <p className={styles.cardText}>{item.text}</p>
            </div>
          ))}
        </div>
        <Image src={imagenes[p.empatizar.imagen]} alt={p.empatizar.imagenAlt} className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
      </section>

      <section className={styles.section} aria-labelledby="investigar-titulo">
        <Encabezado numero={p.investigar.numero} nombre={p.investigar.nombre} titulo={p.investigar.titulo} id="investigar-titulo" />
        <p className={styles.body}>{p.investigar.intro}</p>
        <div className={styles.investigarGrid}>
          <div className={styles.stack}>
            {p.investigar.grupos.map((grupo) => (
              <div key={grupo.titulo} className={styles.lilacCard}>
                <h3 className={styles.subTitle}>{grupo.titulo}</h3>
                <ul className={styles.labelList}>
                  {grupo.items.map((item) => (
                    <li key={item.label} className={styles.labelItem}>
                      <strong>{item.label}:</strong> {item.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Image src={ilustracionEntrevista} alt="Ilustración de una entrevista con usuarios" className={styles.sideImage} sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        {p.investigar.imagenes.map((img) => (
          <div key={img.key} className={styles.stack}>
            <span className={styles.journeyTitle}>{img.alt}</span>
            <Image src={imagenes[img.key]} alt={img.alt} className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
          </div>
        ))}
        <div className={styles.twoCards}>
          <div className={styles.mintCard}>
            <h3 className={styles.subTitle}>{p.investigar.hallazgos.titulo}</h3>
            <ul className={styles.labelList}>
              {p.investigar.hallazgos.items.map((item) => (
                <li key={item} className={styles.labelItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.mintCard}>
            <h3 className={styles.subTitle}>{p.investigar.conclusion.titulo}</h3>
            <ul className={styles.labelList}>
              {p.investigar.conclusion.items.map((item) => (
                <li key={item} className={styles.labelItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="definir-titulo">
        <Encabezado numero={p.definir.numero} nombre={p.definir.nombre} titulo={p.definir.titulo} id="definir-titulo" />
        <div className={styles.pinkBand}>
          <h3 className={styles.subTitle}>{p.definir.insightTitulo}</h3>
          <p className={styles.body}>{p.definir.insightParrafo}</p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="idear-titulo">
        <Encabezado numero={p.idear.numero} nombre={p.idear.nombre} titulo={p.idear.titulo} id="idear-titulo" />
        <div className={styles.twoCards}>
          {p.idear.tarjetas.map((t) => (
            <div key={t.estado} className={t.tone === "nuevo" ? styles.mintCard : styles.lilacCard}>
              <span className={styles.estado}>{t.estado}</span>
              <h3 className={styles.subTitle}>{t.titulo}</h3>
              <ul className={styles.labelList}>
                {t.items.map((item) => (
                  <li key={item} className={styles.labelItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <span className={styles.journeyTitle}>{p.idear.tituloViaje}</span>
        <Image src={imagenes[p.idear.imagen]} alt={p.idear.imagenAlt} className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
        <div className={styles.threeCards}>
          {p.idear.beneficios.map((b) => (
            <div key={b.label} className={styles.lilacCard}>
              <h3 className={styles.subTitle}>{b.label}</h3>
              <p className={styles.cardText}>{b.text}</p>
            </div>
          ))}
        </div>
        <p className={styles.body}>{p.idear.cierre}</p>
      </section>

      <section className={styles.section} aria-labelledby="priorizar-titulo">
        <Encabezado numero={p.priorizar.numero} nombre={p.priorizar.nombre} titulo={p.priorizar.titulo} id="priorizar-titulo" />
        <Parrafos items={p.priorizar.parrafos} />
        <ZoomImage src={imagenes[p.priorizar.imagen]} alt={p.priorizar.imagenAlt} className={styles.fullImage} sizes="(max-width: 900px) 100vw, 1200px" />
      </section>

      <section className={styles.section} aria-labelledby="prototipar-titulo">
        <Encabezado numero={p.prototipar.numero} nombre={p.prototipar.nombre} titulo={p.prototipar.titulo} id="prototipar-titulo" />
        <Parrafos items={p.prototipar.parrafos} />
        <div className={styles.threeCards}>
          <Image src={prototipo1} alt="Prototipo: dashboard de mis casos" className={styles.protoImg} sizes="(max-width: 900px) 100vw, 33vw" />
          <Image src={prototipo2} alt="Prototipo: listado de casos" className={styles.protoImg} sizes="(max-width: 900px) 100vw, 33vw" />
          <Image src={prototipo3} alt="Prototipo: detalle del caso" className={styles.protoImg} sizes="(max-width: 900px) 100vw, 33vw" />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="testear-titulo">
        <Encabezado numero={p.testear.numero} nombre={p.testear.nombre} titulo={p.testear.titulo} id="testear-titulo" />
        <Parrafos items={p.testear.parrafos} />
        <div className={styles.twoCards}>
          <div className={styles.lilacCard}>
            <h3 className={styles.subTitle}>Metodología</h3>
            <ul className={styles.labelList}>
              {p.testear.metodologia.map((item) => (
                <li key={item.label} className={styles.labelItem}>
                  <strong>{item.label}:</strong> {item.text}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.lilacCard}>
            <h3 className={styles.subTitle}>Resultados</h3>
            <ul className={styles.labelList}>
              {p.testear.resultados.map((item) => (
                <li key={item} className={styles.labelItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.mintBand}>
          <h3 className={styles.subTitle}>{p.testear.conclusion.titulo}</h3>
          <ul className={styles.labelList}>
            {p.testear.conclusion.items.map((item) => (
              <li key={item} className={styles.labelItem}>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.body}>{p.testear.conclusion.cierre}</p>
      </section>

      <section className={styles.section} aria-labelledby="solucion-titulo">
        <Encabezado numero={p.solucion.numero} nombre={p.solucion.nombre} titulo={p.solucion.titulo} id="solucion-titulo" />
        <Parrafos items={p.solucion.parrafos} />
        <video className={styles.fullImage} src="/videos/gestion/solucion.mp4" autoPlay muted loop playsInline controls aria-label={p.solucion.imagenAlt} />
      </section>

      <PreFooter />
    </article>
  );
}
