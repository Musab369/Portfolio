import styles from "./Placeholder.module.css";

// Visibly marked block for content you still need to supply.
export default function Placeholder({ children, inline = false, ratio }) {
  const Tag = inline ? "span" : "div";
  return (
    <Tag
      className={`${styles.ph} ${inline ? styles.inline : ""}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      role="note"
    >
      <span className={styles.tag}>Placeholder</span>
      <span>{children}</span>
    </Tag>
  );
}
