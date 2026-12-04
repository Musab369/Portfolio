import styles from "./Button.module.css";

export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
  ...rest
}) {
  const cls = `${styles.btn} ${styles[variant]} ${className}`;
  const external = href && /^https?:\/\//.test(href);

  if (href) {
    return (
      <a
        className={cls}
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        <span className={styles.label}>{children}</span>
        <span className={styles.arrow} aria-hidden="true">
          ↗
        </span>
      </a>
    );
  }

  return (
    <button type="button" className={cls} {...rest}>
      <span className={styles.label}>{children}</span>
    </button>
  );
}
