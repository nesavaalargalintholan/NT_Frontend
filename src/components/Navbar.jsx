import React, { useEffect, useState } from "react";
import { useLang } from "../context/LangContext";

const SECTIONS = ["home", "about", "services", "blogs", "contact"];

export default function Navbar() {
  const { lang, toggleLang, t } = useLang();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Scroll பண்ணும்போது Navbar background மாற
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll Spy (எந்த செக்ஷன்ல இருக்கோம்-னு கண்டுபிடிக்க)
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

  // Click பண்ணும்போது Scroll ஆக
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
          {/* Brand */}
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

          {/* Language toggle + mobile hamburger */}
          <div className="nav-actions">
            <button className="lang-toggle" onClick={toggleLang}>
              <span className={lang === "en" ? "lang-active" : ""}>ENG</span>
              <span className="lang-sep">|</span>
              <span className={lang === "ta" ? "lang-active" : ""}>தமிழ்</span>
            </button>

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
        .navbar-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 14px 8px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        /* ---- Brand ---- */
        .brand {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;       /* 👈 Logo + Text Center-ஆ */
          gap: 10px;
          font-family: var(--font-heading);
          text-decoration: none;
        }

        .brand-logo {
          height: 50px;              /* 👈 Logo உயரம் */
          width: auto;
          object-fit: contain;
          transition: transform 0.3s ease;
          filter: drop-shadow(0 0 6px rgba(198, 161, 91, 0.25));
        }

        .brand:hover .brand-logo {
          transform: scale(1.08);    /* 👈 Hover-ல லேசா பெரிசாகும் */
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.1;
          gap: 0;
        }

        .brand .text-gold-gradient {
          font-size: 20px;           /* 👈 22px → 20px (Logo-க்கு ஏத்து) */
          font-weight: 900;
          letter-spacing: 2px;
        }

        .brand-sub {
          font-size: 11px;           /* 👈 13px → 11px */
          letter-spacing: 2.5px;
          color: var(--text-muted);
          font-weight: 600;
        }

        /* ---- Desktop links ---- */
        .nav-links {
          display: flex;
          list-style: none;
          gap: 6px;
          margin: 0;
          padding: 0;
        }
        .nav-link {
          position: relative;
          background: none;
          border: none;
          cursor: pointer;
          padding: 10px 16px;
          font-family: var(--font-heading);
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.5px;
          color: var(--text-muted);
          transition: color 0.25s ease;
        }
        .nav-link:hover {
          color: var(--primary);
        }
        .nav-link.active {
          color: var(--primary-dark);
        }

        /* Gold underline */
        .nav-underline {
          position: absolute;
          left: 16px;
          right: 16px;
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

        /* ---- Actions ---- */
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .lang-toggle {
          display: flex;
          align-items: center;
          gap: 6px;
          background: var(--surface);
          border: 1px solid var(--border-gold);
          border-radius: var(--radius-pill);
          padding: 6px 14px;
          cursor: pointer;
          font-family: var(--font-heading);
          font-size: 13px;
          font-weight: 700;
          color: var(--text-muted);
          transition: all 0.25s ease;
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
          top: 70px;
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
          max-height: 360px;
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

        /* ---- Responsive ---- */
@media (max-width: 860px) {
  .nav-links { display: none; }
  .hamburger { display: flex; }

  .navbar-inner {
    padding: 15px 18px;        /* 👈 14px 28px → 10px 16px */
    gap: 12px;                 /* 👈 24px → 10px */
  }

  .brand {
    gap: 6px;
  }

  .brand-logo {
    height: 38px;              /* 👈 34px → 28px */
  }

  .brand-sub {
    font-size: 11px;            /* 👈 9px → 8px */
    letter-spacing: 1px;
  }

  .brand .text-gold-gradient {
    font-size: 16px;           /* 👈 16px → 14px */
    letter-spacing: 1px;
  }

  .nav-actions {
    gap: 8px;                  /* 👈 16px → 8px */
  }

  .lang-toggle {
    padding: 4px 10px;         /* 👈 6px 14px → 4px 10px */
    font-size: 12px;
  }
}
      `}</style>
    </>
  );
}