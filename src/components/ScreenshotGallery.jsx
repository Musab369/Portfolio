import { useRef, useState } from "react";
import styles from "./ScreenshotGallery.module.css";

export default function ScreenshotGallery({ screenshots = [], projectName }) {
  const dialogRef = useRef(null);
  if (screenshots.length === 0) return null;

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <div className={styles.triggerRow}>
        <button type="button" className={styles.explore} onClick={open}>
          Explore images of {projectName}
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="project-images-title"
        onClick={(e) => e.target === dialogRef.current && close()}
      >
        <h2 id="project-images-title" className={styles.title}>{projectName} project images</h2>
        <button type="button" className={styles.close} onClick={close}>
          Close
        </button>
        <ul className={styles.gallery}>
          {screenshots.map((shot) => (
            <li key={shot.src} className={styles.imageCard}>
              <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
              <p>{shot.alt}</p>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
