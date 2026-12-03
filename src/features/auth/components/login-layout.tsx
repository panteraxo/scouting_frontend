import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface LoginLayoutProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

function TeamIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="9" cy="9" r="3.2" />
      <path d="M3.5 19c.4-3.1 2.5-5 5.5-5s5.1 1.9 5.5 5" />
      <path d="M16 6.5a3 3 0 0 1 0 5.8M17.5 14.4c1.9.6 3 2.3 3.2 4.6" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 19V11M12 19V5M19 19v-6" />
      <path d="M3.5 19.5h17" />
    </svg>
  );
}

const benefits = [
  { label: "Búsqueda de talentos", Icon: SearchIcon },
  { label: "Evaluación profesional", Icon: TeamIcon },
  { label: "Conexión con clubes y academias", Icon: ChartIcon },
];

/** Presentación de la pantalla de acceso. No contiene lógica de autenticación. */
export function LoginLayout({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}: LoginLayoutProps) {
  return (
    <main className="loginPage">
      <div className="loginBackdrop" aria-hidden="true">
        <Image
          src="/futbol.png"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          className="loginBackdropImage"
        />
      </div>

      <div className="loginCard">
        <aside className="loginHero">
          <div className="loginHeroMedia" aria-hidden="true">
            <Image
              src="/futbol.png"
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 530px"
              className="loginHeroImage"
            />
          </div>
          <div className="loginHeroOverlay" aria-hidden="true" />

          <div className="loginHeroContent">
            <Link className="loginBrand" href="/">
              Scouting.pe
            </Link>

            <div className="loginHeroCopy">
              <h1>
                El talento también se <span>busca</span>
              </h1>
              <p>
                Conecta, evalúa y haz seguimiento de jugadores de fútbol a nivel
                competitivo en el Perú.
              </p>
            </div>

            <ul className="loginBenefits">
              {benefits.map(({ label, Icon }) => (
                <li key={label}>
                  <Icon />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section className="loginPanel">
          <p className="loginTagline">
            Más oportunidades
            <br />
            para el fútbol peruano
          </p>

          <div className="loginPanelInner">
            <p className="loginEyebrow">{eyebrow}</p>
            <header className="loginHeader">
              <h2>{title}</h2>
              {subtitle ? <p>{subtitle}</p> : null}
            </header>

            {children}

            {footer ? <footer className="loginFooter">{footer}</footer> : null}
          </div>
        </section>
      </div>
    </main>
  );
}
