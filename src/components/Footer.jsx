import React from "react";
import { useLang } from "../context/LangContext";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="site-footer">
        <div className="footer-inner">

          {/* Left — Copyright */}
          <div className="footer-left">
            <p className="footer-copy">
              © {year}{" "}
              <span className="footer-brand">Nesavalargalin Tholan</span>.
              <br />
              <span className="footer-rights">{t("footer.rights")}</span>
            </p>
          </div>

          {/* Center — Logo */}
          <div className="footer-center">
            <img
              src="/image/Logo_Bg.png"
              alt="Nesavalargalin Tholan"
              className="footer-logo"
            />
          </div>

          {/* Right — Developed by */}
          <div className="footer-right">
            <p className="footer-dev">
              {t("footer.developedBy")}{" "}
              <a
                href="https://vetriantechnologysolutions.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-dev-link"
              >
                Vetrian Technology Solutions
              </a>
            </p>
          </div>

        </div>
      </footer>

      {/* ---------- Scoped Styles ---------- */}
      <style>{`
        .site-footer {
          background: #ffffff;
          padding: 30px 28px;
          border-top: 1.5px solid rgba(198, 161, 91, 0.3);
          position: relative;
          overflow: hidden;
        }

        .site-footer::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            45deg,
            rgba(198, 161, 91, 0.05) 0px,
            rgba(198, 161, 91, 0.05) 1px,
            transparent 1px,
            transparent 10px
          );
          pointer-events: none;
        }

        .footer-inner {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 20px;
        }

        /* ---- Left: Copyright ---- */
        .footer-left {
          text-align: left;
        }

        .footer-copy {
          font-family: var(--font-heading);    /* 👈 Cinzel (same for EN & TA) */
          font-size: 16px;
          letter-spacing: 0.5px;
          color: #14503F;
          line-height: 1.6;
          margin: 0;
        }

        .footer-brand {
          color: #8C6B1F;
          font-weight: 700;
          text-shadow: 0 1px 2px rgba(140, 107, 31, 0.2);
        }

        .footer-rights {
          font-size: 14px;
          color: rgba(20, 80, 63, 0.65);
        }

        /* ---- Center: Logo ---- */
        .footer-center {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .footer-logo {
          height: 150px;
          width: auto;
          object-fit: contain;
          filter: drop-shadow(0 0 10px rgba(198, 161, 91, 0.3));
          transition: transform 0.35s ease;
        }

        .footer-logo:hover {
          transform: scale(1.08);
        }

        /* ---- Right: Developed by ---- */
        .footer-right {
          text-align: right;
        }

        .footer-dev {
          font-family: var(--font-heading);    /* 👈 Cinzel (same for EN & TA) */
          font-size: 16px;
          letter-spacing: 0.5px;
          color: #14503F;
          margin: 0;
        }

        /* Vetrian Tech Link — Hover Gold Underline */
        .footer-dev-link {
          color: #8C6B1F;
          font-weight: 700;
          text-decoration: none;
          position: relative;
          display: inline-block;
          transition: color 0.3s ease;
        }

        .footer-dev-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 0;
          height: 1.5px;
          background: linear-gradient(
            90deg,
            #8C6B1F,
            #C9A227,
            #FFD700
          );
          transition: width 0.4s ease;
          border-radius: 2px;
        }

        .footer-dev-link:hover {
          color: #C9A227;
        }

        .footer-dev-link:hover::after {
          width: 100%;
        }

        /* ============================================
           RESPONSIVE
           ============================================ */

        @media (max-width: 860px) {
          .footer-inner {
            grid-template-columns: 1fr;
            gap: 18px;
            text-align: center;
          }

          .footer-left,
          .footer-right {
            text-align: center;
          }

          .footer-logo {
            height: 90px;
          }

          .footer-copy,
          .footer-dev {
            font-size: 14px;
          }
        }

        @media (max-width: 600px) {
          .site-footer {
            padding: 22px 16px;
          }

          .footer-logo {
            height: 70px;
          }

          .footer-copy,
          .footer-dev {
            font-size: 13px;
          }

          .footer-rights {
            font-size: 12px;
          }
        }
      `}</style>
    </>
  );
}