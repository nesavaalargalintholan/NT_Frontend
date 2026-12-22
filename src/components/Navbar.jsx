import React, { useEffect, useState } from "react";
import { useLang } from "../context/LangContext";
import { FiPhone } from "react-icons/fi";

const SECTIONS = ["home", "about", "services", "blogs", "contact"];

export default function Navbar() {
  const { lang, toggleLang, t } = useLang();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let best = null;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!best || entry.intersectionRatio > best.intersectionRatio) {
              best = entry;
            }
          }
        });
        if (best) setActive(best.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActive(id);
      setMobileOpen(false);
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-inner">
          {/* Brand — Left Edge */}
          <button className="brand" onClick={() => scrollTo("home")}>
            <img
              src="/image/Logo_Bg.png"
              alt="Nesavalargalin Tholan Logo"
              className="brand-logo"
            />
            <span className="brand-text">
              <span className="brand-sub">Nesavaalargalin</span>
              <span className="text-gold-gradient">Tholan</span>
            </span>
          </button>

          {/* Desktop links */}
          <ul className="nav-links">
            {SECTIONS.map((id) => (
              <li key={id}>
                <button
                  className={`nav-link ${active === id ? "active" : ""}`}
                  onClick={() => scrollTo(id)}
                >
                  {t(`nav.${id}`)}
                  <span className="nav-underline" />
                </button>
              </li>
            ))}
          </ul>

          {/* Language toggle + Contact + Hamburger */}
          <div className="nav-actions">
            <button className="lang-toggle" onClick={toggleLang}>
              <span className={lang === "en" ? "lang-active" : ""}>ENG</span>
              <span className="lang-sep">|</span>
              <span className={lang === "ta" ? "lang-active" : ""}>தமிழ்</span>
            </button>

            <a href="tel:+918056641551" className="nav-contact">
              <FiPhone className="nav-contact-icon" />
              <span className="nav-contact-label">{t("nav.contact")} : </span>
              <span className="nav-contact-num">+91 80566 41551</span>
            </a>

            <button
              className="hamburger"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
            >
              <span className={mobileOpen ? "open" : ""}></span>
              <span className={mobileOpen ? "open" : ""}></span>
              <span className={mobileOpen ? "open" : ""}></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        {SECTIONS.map((id) => (
          <button
            key={id}
            className={`mobile-link ${active === id ? "active" : ""}`}
            onClick={() => scrollTo(id)}
          >
            {t(`nav.${id}`)}
          </button>
        ))}

        <a href="tel:+918056641551" className="mobile-contact">
          <FiPhone />
          <span>{t("nav.contact")}: +91 80566 41551</span>
        </a>
      </div>

      {/* ---------- Scoped styles ---------- */}
      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          background: rgba(246, 248, 242, 0.85);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid transparent;
          transition: all 0.3s ease;
        }
        .navbar-scrolled {
          background: rgba(246, 248, 242, 0.95);
          border-bottom: 1px solid var(--border);
          box-shadow: var(--shadow-sm);
        }

        /* 👇 Zoom-safe Navbar */
        .navbar-inner {
          max-width: 100%;
          margin: 0 auto;
          padding: clamp(10px, 1.2vw, 16px) clamp(20px, 4vw, 60px);
          display: grid;
          grid-template-columns: auto 1fr auto;   /* 👈 Brand | Center | Actions */
          align-items: center;
          gap: clamp(12px, 2vw, 24px);
        }

        /* ---- Brand ---- */
        .brand {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: clamp(6px, 0.8vw, 10px);
          font-family: var(--font-heading);
          text-decoration: none;
          flex-shrink: 0;
          justify-self: start;
        }

        .brand-logo {
          height: clamp(38px, 4vw, 60px);     /* 👈 Fluid Logo */
          width: auto;
          object-fit: contain;
          transition: transform 0.3s ease;
          filter: drop-shadow(0 0 6px rgba(198, 161, 91, 0.25));
        }

        .brand:hover .brand-logo {
          transform: scale(1.08);
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.1;
          gap: 0;
        }

        .brand .text-gold-gradient {
          font-size: clamp(15px, 1.6vw, 20px);
          font-weight: 900;
          letter-spacing: clamp(1px, 0.15vw, 2px);
        }

        .brand-sub {
          font-size: clamp(9px, 0.8vw, 11px);
          letter-spacing: clamp(1px, 0.2vw, 2.5px);
          color: var(--text-muted);
          font-weight: 600;
        }

        /* ---- Desktop links ---- */
        .nav-links {
          display: flex;
          list-style: none;
          gap: clamp(2px, 0.4vw, 6px);
          margin: 0;
          padding: 0;
          justify-self: center;
        }
        .nav-link {
          position: relative;
          background: none;
          border: none;
          cursor: pointer;
          padding: clamp(6px, 0.7vw, 10px) clamp(10px, 1vw, 16px);
          font-family: var(--font-heading);
          font-size: clamp(12px, 0.95vw, 14px);
          font-weight: 600;
          letter-spacing: 0.5px;
          color: var(--text-muted);
          transition: color 0.25s ease;
          white-space: nowrap;
        }
        .nav-link:hover {
          color: var(--primary);
        }
        .nav-link.active {
          color: var(--primary-dark);
        }

        .nav-underline {
          position: absolute;
          left: 12px;
          right: 12px;
          bottom: 4px;
          height: 2px;
          border-radius: 2px;
          background: var(--grad-gold-text);
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.3s ease;
        }
        .nav-link.active .nav-underline {
          transform: scaleX(1);
        }

        /* ---- Actions (Right Side) ---- */
        .nav-actions {
          display: flex;
          align-items: center;
          gap: clamp(8px, 1.2vw, 18px);       /* 👈 Fluid Gap */
          flex-shrink: 0;
          justify-self: end;
        }

        /* ---- Language Toggle ---- */
        .lang-toggle {
          display: flex;
          align-items: center;
          gap: 6px;
          background: var(--surface);
          border: 1px solid var(--border-gold);
          border-radius: var(--radius-pill);
          padding: clamp(4px, 0.4vw, 6px) clamp(10px, 1vw, 14px);
          cursor: pointer;
          font-family: var(--font-heading);
          font-size: clamp(11px, 0.9vw, 13px);
          font-weight: 700;
          color: var(--text-muted);
          transition: all 0.25s ease;
          white-space: nowrap;
        }
        .lang-toggle:hover {
          border-color: var(--gold-antique);
          box-shadow: var(--glow-gold);
        }
        .lang-active {
          color: var(--primary);
        }
        .lang-sep {
          color: var(--border);
        }

        /* ---- Contact Number (Desktop) ---- */
        .nav-contact {
          display: flex;
          align-items: center;
          gap: clamp(4px, 0.5vw, 8px);
          padding: clamp(5px, 0.6vw, 8px) clamp(10px, 1vw, 16px);
          background: var(--surface);
          border: 1px solid var(--border-gold);
          border-radius: var(--radius-pill);
          color: var(--primary-dark);
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: var(--shadow-sm);
          white-space: nowrap;
        }

        .nav-contact:hover {
          background: var(--primary-dark);
          border-color: var(--primary-dark);
          color: #fff;
          box-shadow: var(--glow-gold);
          transform: translateY(-2px);
        }

        .nav-contact-icon {
          font-size: clamp(13px, 1.1vw, 16px);
          color: var(--gold-antique);
          transition: color 0.3s ease;
        }

        .nav-contact:hover .nav-contact-icon {
          color: #fff;
        }

        .nav-contact-label {
          font-family: var(--font-heading);
          font-size: clamp(10px, 0.9vw, 12px);
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--primary);
          transition: color 0.3s ease;
        }

        .nav-contact:hover .nav-contact-label {
          color: #fff;
        }

        .nav-contact-num {
          font-family: var(--font-heading);
          font-size: clamp(11px, 1vw, 14px);
          font-weight: 800;
          letter-spacing: 0.5px;
          color: var(--primary-dark);
          transition: color 0.3s ease;
        }

        .nav-contact:hover .nav-contact-num {
          color: #fff;
        }

        /* ---- Hamburger ---- */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
        }
        .hamburger span {
          width: 22px;
          height: 2px;
          background: var(--text);
          border-radius: 2px;
          transition: all 0.3s ease;
        }
        .hamburger span.open:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }
        .hamburger span.open:nth-child(2) {
          opacity: 0;
        }
        .hamburger span.open:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        /* ---- Mobile menu ---- */
        .mobile-menu {
          position: fixed;
          top: clamp(60px, 8vh, 80px);
          left: 0;
          right: 0;
          z-index: 999;
          background: var(--surface);
          display: flex;
          flex-direction: column;
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s ease;
        }
        .mobile-menu.open {
          max-height: 480px;
        }
        .mobile-link {
          background: none;
          border: none;
          text-align: left;
          padding: 14px 28px;
          font-family: var(--font-heading);
          font-size: 15px;
          font-weight: 600;
          color: var(--text-muted);
          cursor: pointer;
          border-bottom: 1px solid var(--border);
        }
        .mobile-link.active {
          color: var(--primary-dark);
          background: var(--primary-soft);
          border-left: 3px solid var(--gold-antique);
        }

        .mobile-contact {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 28px;
          font-family: var(--font-heading);
          font-size: 14px;
          font-weight: 700;
          color: var(--primary-dark);
          text-decoration: none;
          background: var(--primary-soft);
          border-top: 1px solid var(--border);
        }

        /* ---- Responsive ---- */
        @media (max-width: 860px) {
          .nav-links { display: none; }
          .hamburger { display: flex; }

          /* 👇 Mobile-ல Grid-க்கு பதிலா Flex */
          .navbar-inner {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 14px 20px;
            gap: 12px;
          }

          .nav-contact {
            display: none;
          }

          .brand-logo {
            height: 38px;
          }

          .brand-sub {
            font-size: 10px;
            letter-spacing: 1px;
          }

          .brand .text-gold-gradient {
            font-size: 16px;
            letter-spacing: 1px;
          }

          .nav-actions {
            gap: 10px;
          }

          .lang-toggle {
            padding: 4px 10px;
            font-size: 12px;
          }
        }
      `}</style>
    </>
  );
}