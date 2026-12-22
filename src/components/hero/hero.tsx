import Image from "next/image";
import styles from "./hero.module.css";
import { RoleLine } from "./role-line";

/** Set to the PDF path (e.g. "/serhii-orlenko-cv.pdf") once the CV is ready. */
const CV_HREF: string | undefined = undefined;

function StatusChip({ label, className }: { label: string; className: string }) {
  return (
    <p className={`${styles.chip} ${className}`}>
      <Image src="/hero/status-dot.svg" alt="" width={8} height={8} />
      {label}
    </p>
  );
}

export function Hero() {
  return (
    <div className={styles.hero}>
      <header className={styles.header}>
        <span className={styles.logo}>serhii.orlenko</span>
        <StatusChip
          label="Now building: TachoBook"
          className={styles.chipDesktop}
        />
        {/* The fullscreen menu has no design yet, so the button is inactive. */}
        <button type="button" className={styles.menu} aria-disabled="true">
          Menu
          <span className={styles.menuIcon} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        <span className={styles.crossLeft} aria-hidden="true" />
        <span className={styles.crossMiddle} aria-hidden="true" />
      </header>

      <main className={styles.main}>
        <div className={styles.content}>
          <StatusChip
            label="Building TachoBook"
            className={styles.chipMobile}
          />
          <RoleLine />
          <h1 className={styles.headline}>
            I help product teams test ideas with <em>real users</em> before
            months of building.
          </h1>
          <p className={styles.subheadline}>
            I design mobile and web apps and use AI to turn them into working
            prototypes fast.
          </p>
          <div className={styles.actions}>
            <a href="#work" className={`${styles.button} ${styles.primary}`}>
              {"View work  "}
              <span aria-hidden="true">→</span>
            </a>
            <a
              href={CV_HREF}
              download={CV_HREF ? true : undefined}
              aria-disabled={CV_HREF ? undefined : true}
              role={CV_HREF ? undefined : "link"}
              className={`${styles.button} ${styles.secondary}`}
            >
              {"Download CV  "}
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <figure className={styles.figure}>
          <div className={styles.selection}>
            <Image
              className={styles.photo}
              src="/hero/serhii-orlenko.png"
              alt="Serhii Orlenko in a blue bandana and glasses"
              width={1254}
              height={1254}
              sizes="(max-width: 767px) 176px, 380px"
              preload
            />
            <span className={styles.handle} />
            <span className={styles.handle} />
            <span className={styles.handle} />
            <span className={styles.handle} />
          </div>
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet="/hero/wireframe-globe-mobile.svg"
              width={85}
              height={85}
            />
            <img
              className={styles.globe}
              src="/hero/wireframe-globe.svg"
              alt=""
              width={198}
              height={198}
            />
          </picture>
          <figcaption className={styles.sizeTag}>
            Serhii Orlenko
            <span className={styles.sizeTagRole}>
              {" · Product Design Engineer"}
            </span>
          </figcaption>
          <p className={styles.readout} aria-hidden="true">
            rot: 18°
            <br />
            x: 0.618
          </p>
        </figure>
      </main>

      <div className={styles.footer}>
        <span>{"01  Mobile + web"}</span>
        <span>{"02  Figma → prototype"}</span>
        <span>{"03  Tested with real users"}</span>
        <span aria-hidden="true">Scroll ↓</span>
        <span className={styles.crossLeft} aria-hidden="true" />
        <span className={styles.crossRight} aria-hidden="true" />
      </div>
    </div>
  );
}
