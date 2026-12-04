import Header from "./components/Header.jsx";
import PageCurtain from "./components/PageCurtain.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import FeaturedProject from "./sections/FeaturedProject.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Services from "./sections/Services.jsx";
import Contact from "./sections/Contact.jsx";
import { site } from "./content/siteContent.js";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <PageCurtain name={site.name} />
      <Header />
      <main id="main">
        <Hero />
        <FeaturedProject />
        <About />
        <Skills />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
