import Image from "next/image";
import Link from "next/link";
import Icon from "../../componentes-base/icon/Icon";
import perfilNotebook from "@/assets/images/sello/perfil-notebook.png";
import procesoAnterior from "@/assets/images/sello/proceso-anterior.png";
import journeyPostulante from "@/assets/images/sello/journey-postulante.png";
import journeyAnalista from "@/assets/images/sello/journey-analista.png";
import journeyEvaluador from "@/assets/images/sello/journey-evaluador.png";
import { caso } from "./sello.data";
import styles from "./SelloProject.module.css";

const journeyImages = [journeyPostulante, journeyAnalista, journeyEvaluador];

export default function SelloProject() {
  return (
    <article className={styles.page}>
      <Link href="/productos-digitales" className={styles.back}>
        <Icon name="arrow-left" size={16} />
        {caso.volver}
      </Link>

      <ul className={styles.tags}>
        {caso.tags.map((tag) => (
          <li key={tag.label} className={`${styles.tag} ${tag.tone === "green" ? styles.tagGreen : ""}`}>
            {tag.tone === "green" && <span className={styles.tagDot} aria-hidden="true" />}
            {tag.label}
          </li>
        ))}
      </ul>

      <header className={styles.header}>
        <h1 className={styles.title}>{caso.title}</h1>
        <p className={styles.description}>{caso.description}</p>
      </header>

      <dl className={styles.meta}>
        {caso.meta.map((item) => (
          <div key={item.label} className={`${styles.metaItem} ${item.wide ? styles.metaWide : ""}`}>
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
          </div>
          <Image
            src={perfilNotebook}
            alt="Pantalla Mi Perfil de la nueva plataforma Sello Calidad de la Leña en un notebook"
            className={styles.contextoImage}
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>

        <div className={styles.threeCards}>
          {caso.contexto.cards.map((card) => (
            <div key={card.number} className={styles.softCard}>
              <span className={styles.cardNumber}>{card.number}</span>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardText}>{card.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.challenge}>
          <span className={styles.challengeLabel}>{caso.desafio.label}</span>
          <p className={styles.challengeText}>{caso.desafio.text}</p>
        </div>
      </section>

      <section className={styles.processBand} aria-labelledby="proceso-titulo">
        <h2 id="proceso-titulo" className={styles.processTitle}>
          {caso.proceso.title}
        </h2>
        <div className={styles.processGrid}>
          {caso.proceso.etapas.map((etapa) => (
            <div key={etapa.chip} className={styles.processCard}>
              <span className={`${styles.chip} ${toneClass(styles, etapa.tone)}`}>{etapa.chip}</span>
              {etapa.items.map((item) => (
                <p key={item.label} className={styles.processItem}>
                  <strong className={styles.processLabel}>{item.label}:</strong> {item.text}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.rol} aria-labelledby="rol-titulo">
        <div className={styles.rolHead}>
          <span className={styles.rolChip}>{caso.rol.chip}</span>
          <h2 id="rol-titulo" className={styles.sectionTitle}>
            {caso.rol.title}
          </h2>
        </div>
        <div className={styles.rolGrid}>
          {caso.rol.etapas.map((etapa) => (
            <div key={etapa.chip} className={`${styles.rolCard} ${styles[`border${capitalize(etapa.tone)}`]}`}>
              <span className={`${styles.chip} ${toneClass(styles, etapa.tone)}`}>{etapa.chip}</span>
              <h3 className={styles.rolTitle}>{etapa.title}</h3>
              <ul className={styles.rolList}>
                {etapa.items.map((item) => (
                  <li key={item.title} className={styles.rolItem}>
                    <span className={`${styles.bullet} ${styles[`bullet${capitalize(etapa.tone)}`]}`} aria-hidden="true" />
                    <div className={styles.rolItemText}>
                      <span className={styles.rolItemTitle}>{item.title}</span>
                      {"text" in item && item.text && <span className={styles.rolItemSub}>{item.text}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.journeys} aria-labelledby="journeys-titulo">
        <div className={styles.stack}>
          <h2 id="journeys-titulo" className={styles.sectionTitle}>
            {caso.journeys.title}
          </h2>
          <p className={styles.body}>{caso.journeys.description}</p>
        </div>
        <Image
          src={procesoAnterior}
          alt="Diagrama del proceso anterior con tres puntos críticos: interacciones desconectadas, asignación manual y formularios rígidos"
          className={styles.fullImage}
          sizes="(max-width: 900px) 100vw, 1000px"
        />
        <div className={styles.journeyGrid}>
          {caso.journeys.items.map((item, i) => (
            <div key={item.title} className={styles.journeyItem}>
              <span className={styles.journeyTitle}>{item.title}</span>
              <Image src={journeyImages[i]} alt={item.alt} className={styles.journeyImage} sizes="(max-width: 900px) 100vw, 33vw" />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.testimonios} aria-labelledby="testimonios-titulo">
        <h2 id="testimonios-titulo" className={styles.sectionTitle}>
          {caso.testimonios.title}
        </h2>
        <div className={styles.testimoniosGrid}>
          {caso.testimonios.grupos.map((grupo) => (
            <div key={grupo.title} className={styles.stack}>
              <h3 className={styles.groupTitle}>{grupo.title}</h3>
              {grupo.personas.map((persona) => (
                <figure key={persona.name} className={styles.quoteCard}>
                  <div className={styles.person}>
                    <span className={`${styles.avatar} ${grupo.tone === "pink" ? styles.avatarPink : styles.avatarIndigo}`} aria-hidden="true">
                      {persona.initial}
                    </span>
                    <div className={styles.personText}>
                      <span className={styles.personName}>{persona.name}</span>
                      <span className={styles.personRole}>{persona.role}</span>
                    </div>
                  </div>
                  <blockquote className={styles.quote}>{persona.quote}</blockquote>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.pantallas} aria-labelledby="pantallas-titulo">
        <div className={styles.stack}>
          <span className={styles.rolChip}>{caso.pantallas.chip}</span>
          <h2 id="pantallas-titulo" className={styles.sectionTitle}>
            {caso.pantallas.title}
          </h2>
          <p className={styles.body}>{caso.pantallas.description}</p>
        </div>

        {caso.pantallas.filas.map((fila) => (
          <div key={fila.numero} className={`${styles.pantallaRow} ${fila.reverse ? styles.pantallaReverse : ""}`}>
            <div className={styles.pantallaText}>
              <div className={styles.pantallaMeta}>
                <span className={styles.pantallaNumero}>{fila.numero}</span>
                <span className={`${styles.chip} ${toneClass(styles, fila.tone)}`}>{fila.chip}</span>
              </div>
              <h3 className={styles.pantallaTitle}>{fila.title}</h3>
              {"text" in fila && fila.text && <p className={styles.body}>{fila.text}</p>}
              {"items" in fila && fila.items && (
                <ul className={styles.pantallaList}>
                  {fila.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className={styles.pantallaMedia}>
              {fila.media.type === "video" ? (
                <video
                  className={styles.video}
                  src="/videos/sello/registro-login.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  aria-label="Video del registro de una persona jurídica"
                />
              ) : (
                <div className={styles.placeholder} style={{ height: fila.media.height }}>
                  <Icon name="download" size={32} />
                  <span>{fila.media.label}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </section>

      <section className={styles.resultsBand} aria-labelledby="resultados-titulo">
        <h2 id="resultados-titulo" className={styles.sectionTitle}>
          {caso.resultados.title}
        </h2>
        <div className={styles.resultsGrid}>
          {caso.resultados.items.map((item) => (
            <div key={item.valor} className={`${styles.resultCard} ${item.destacado ? styles.resultHighlight : ""}`}>
              <p className={styles.resultValue}>{item.valor}</p>
              <p className={styles.resultText}>{item.texto}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

type Tone = "blue" | "green" | "orange" | "pink" | "indigo";
type Styles = Record<string, string>;

function capitalize(tone: Tone): string {
  return tone.charAt(0).toUpperCase() + tone.slice(1);
}

function toneClass(s: Styles, tone: Tone): string {
  return s[`chip${capitalize(tone)}`] ?? "";
}
