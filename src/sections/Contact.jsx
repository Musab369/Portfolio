import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { links } from "../content/siteContent.js";
import styles from "./Contact.module.css";

export default function Contact() {
  const [status, setStatus] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setStatus("Email address copied");
    } catch {
      setStatus("Couldn't copy. Please select the address instead");
    }
    setTimeout(() => setStatus(""), 2500);
  };

  return (
    <section id="contact" className="section container" aria-labelledby="contact-title">
      <SectionHeading
        id="contact-title"
        index="06"
        eyebrow="Contact"
        title="Let's build something useful"
        intro="Open to internships and freelance projects. The quickest way to reach me is email."
      />

      <Reveal className={styles.mail}>
        <a className={styles.email} href={`mailto:${links.email}`}>
          {links.email}
        </a>
        <button type="button" className={styles.copy} onClick={copy}>
          Copy email
        </button>
        <span className={styles.status} role="status" aria-live="polite">
          {status}
        </span>
      </Reveal>

    </section>
  );
}
