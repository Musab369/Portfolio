import { useEffect, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import styles from "./PageCurtain.module.css";

// Short load transition: a lime panel slides away to reveal the page.
export default function PageCurtain({ name }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState("in"); // in -> out -> gone

  useEffect(() => {
    if (reduced) {
      setPhase("gone");
      return;
    }
    const t1 = setTimeout(() => setPhase("out"), 700);
    const t2 = setTimeout(() => setPhase("gone"), 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reduced]);

  if (phase === "gone") return null;

  return (
    <div
      className={`${styles.curtain} ${phase === "out" ? styles.out : ""}`}
      aria-hidden="true"
    >
      <span className={styles.name}>{name}</span>
    </div>
  );
}
