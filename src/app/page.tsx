"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

const features = [
  "Enfoque integrador y personalizado",
  "Resultados prácticos en pocas sesiones",
  "Confidencialidad total y entorno seguro",
];

const testimonios = [
  {
    name: "María G.",
    detail: "6 sesiones · ansiedad generalizada",
    quote:
      "Llegué con ataques de pánico que no me dejaban salir de casa. En menos de dos meses, Ana me dio herramientas para entender mi ansiedad y hoy vivo con mucha más libertad.",
  },
  {
    name: "Carlos R.",
    detail: "8 sesiones · duelo y baja autoestima",
    quote:
      "Después de una pérdida importante, me sentía bloqueado. Ana me ayudó a reconstruir mi identidad y a recuperar la ilusión.",
  },
];

export default function Home() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={styles.page}>
      <header className={styles.navbar}>
        <div className={styles.logo}>Ana Belén Medialdea</div>
        <nav className={styles.navLinks} aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#quienes">Quiénes somos</a>
          <a href="#testimonios">Testimonios</a>
        </nav>
      </header>

      <main className={styles.container}>
        <section id="inicio" className={styles.heroSection}>
          <div className={styles.heroCard}>
            <div className={styles.heroText}>
              <span className={styles.subhead}>Hola, soy Ana Belén Medialdea</span>
              <h1 className={styles.title}>Psicóloga especialista en Terapia Breve</h1>
              <div className={styles.tagline}>
                <span aria-hidden="true">⚡</span>
                Logra objetivos con menos tiempo y menor sufrimiento
              </div>
              <p className={styles.description}>
                Enfoque práctico y centrado en soluciones. Acompaño a personas como tú a superar obstáculos con estrategias efectivas y a potenciar recursos internos reales.
              </p>
              <div className={styles.actions}>
                <a className={styles.ctaPrimary} href="#contacto">
                  Contacta conmigo
                </a>
                <a
                  className={styles.ctaSecondary}
                  href="mailto:ana@terapiabreve.es"
                  rel="noopener noreferrer"
                >
                  Enviar correo
                </a>
              </div>
            </div>
            <div className={styles.heroVisual} aria-hidden="true">
              <div className={styles.heroIcon}>🧠</div>
            </div>
          </div>
        </section>

        <section id="quienes" className={styles.section}>
          <div className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>Quiénes somos</h2>
            <div className={styles.gridTwo}>
              <p>
                <strong>Ana Belén Medialdea</strong> es psicóloga sanitaria con más de 12 años de experiencia en terapia breve estratégica. Su método se basa en la evidencia científica y en la comprensión profunda de cada persona, activando sus recursos para lograr cambios reales en pocas sesiones.
              </p>
              <p>
                Creemos en un acompañamiento respetuoso, sin juicios, donde cada paciente es protagonista de su proceso. La terapia breve no solo alivia síntomas, sino que transforma la relación con uno mismo y con el entorno.
              </p>
            </div>
            <div className={styles.badgeList}>
              {features.map((feature) => (
                <span key={feature} className={styles.featureBadge}>
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonios" className={styles.section}>
          <div className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>Testimonios · casos exitosos</h2>
            <div className={styles.testimonialGrid}>
              {testimonios.map((item) => (
                <article key={item.name} className={styles.testimonialCard}>
                  <p className={styles.testimonialAuthor}>{item.name}</p>
                  <p className={styles.testimonialMeta}>{item.detail}</p>
                  <p className={styles.testimonialText}>&ldquo;{item.quote}&rdquo;</p>
                </article>
              ))}
            </div>
            <p className={styles.smallNote}>
              testimonios reales con consentimiento
            </p>
          </div>
        </section>

        <section id="contacto" className={styles.section}>
          <div className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>Contacta conmigo</h2>
            <div className={styles.contactGrid}>
              <div>
                <p className={styles.contactIntro}>
                  Estoy disponible para sesiones individuales, valoraciones iniciales y acompañamiento estratégico.
                </p>
                <div className={styles.contactInfo}>
                  <p>
                    <strong>Teléfono:</strong> <a href="tel:+34612345678">+34 612 345 678</a>
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    <a href="mailto:ana@terapiabreve.es">ana@terapiabreve.es</a>
                  </p>
                </div>
              </div>
              <div className={styles.contactActions}>
                <a
                  className={styles.contactButton}
                  href="https://wa.me/34612345678"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
                <a
                  className={styles.contactButtonSecondary}
                  href="mailto:ana@terapiabreve.es"
                >
                  Enviar email
                </a>
              </div>
            </div>
            <p className={styles.smallNote}>
              Reserva tu primera sesión informativa sin compromiso.
            </p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>&copy; 2026 · <strong>Ana Belén Medialdea</strong> · Psicología y Terapia Breve</p>
      </footer>

      {showScroll && (
        <button
          className={styles.scrollToTop}
          onClick={scrollToTop}
          aria-label="Volver al inicio"
          title="Arriba"
          style={{ display: "flex" }}
        >
          ↑
        </button>
      )}
    </div>
  );
}
