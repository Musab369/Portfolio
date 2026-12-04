import { Fragment, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Button from "../components/Button.jsx";
import Reveal from "../components/Reveal.jsx";
import OrbFallback from "../three/OrbFallback.jsx";
import OrbBoundary from "../three/OrbBoundary.jsx";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { useWebGLSupport } from "../hooks/useWebGLSupport.js";
import { hero } from "../content/siteContent.js";
import styles from "./Hero.module.css";

// Three.js is only downloaded when the orb is actually needed.
const HeroOrb = lazy(() => import("../three/HeroOrb.jsx"));

export default function Hero() {
  const reduced = useReducedMotion();
  const hasWebGL = useWebGLSupport();
  const [failed, setFailed] = useState(false);
  const [orbReady, setOrbReady] = useState(false);
  const onFail = useCallback(() => setFailed(true), []);
  const rootRef = useRef(null);

  // Respect data-saver and very low-memory devices: keep the lightweight CSS orb.
  const lowPower = useMemo(() => {
    const conn = navigator.connection;
    return Boolean(conn?.saveData) || Boolean(navigator.deviceMemory && navigator.deviceMemory <= 2);
  }, []);

  const show3D = hasWebGL && !failed && !lowPower;

  // Start loading the 3D chunk only once the browser is idle, so text and
  // buttons paint first and the 118 kB chunk never competes with them.
  useEffect(() => {
    if (!show3D) return;
    const start = () => setOrbReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(start, 600);
    return () => clearTimeout(t);
  }, [show3D]);

  // Restrained parallax: the orb drifts slightly slower than the page.
  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      root.style.setProperty("--parallax", `${y * 0.12}px`);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  const words = hero.title.split(" ");
  const orbLive = show3D && orbReady;

  return (
    <section id="top" ref={rootRef} className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <Reveal as="p" delay={900} className={styles.eyebrow}>
            {hero.eyebrow}
          </Reveal>

          <h1 id="hero-title" className={styles.title}>
            {words.map((w, i) => {
              const bare = w.replace(/[^\w]/g, "").toLowerCase();
              const lit = bare === hero.highlight?.toLowerCase();
              return (
                <Fragment key={i}>
                  <span className={styles.wordMask}>
                    <span
                      className={`${styles.word} ${lit ? styles.lit : ""}`}
                      style={{ animationDelay: `${1000 + i * 70}ms` }}
                    >
                      {w}
                    </span>
                  </span>{" "}
                </Fragment>
              );
            })}
          </h1>

          <Reveal as="p" delay={1300} className={styles.intro}>
            {hero.intro}
          </Reveal>

          <Reveal delay={1450} className={styles.actions}>
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="ghost">
              {hero.secondaryCta.label}
            </Button>
          </Reveal>
        </div>

        <div className={styles.stage}>
          <div className={styles.orb}>
            {orbLive ? (
              <OrbBoundary fallback={<OrbFallback />}>
                <Suspense fallback={<OrbFallback />}>
                  <HeroOrb reducedMotion={reduced} onFail={onFail} />
                </Suspense>
              </OrbBoundary>
            ) : (
              <OrbFallback />
            )}
          </div>
          {orbLive && !reduced && (
            <p className={styles.hint} aria-hidden="true">
              <span className={styles.hintMouse}>Move your cursor · click the orb</span>
              <span className={styles.hintTouch}>Tap the orb</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
