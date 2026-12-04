import styles from "./OrbFallback.module.css";

// Pure CSS orb: shown while the 3D chunk loads, when WebGL is unavailable,
// or if the 3D scene fails.
export default function OrbFallback() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.ring} />
      <div className={styles.orb} />
    </div>
  );
}
