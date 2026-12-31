import React from "react";
import { useLang } from "../context/LangContext";

export const About = () => {
  const { t } = useLang();

  return (
    <>
      <main id="about" className="about-page" style={{ scrollMarginTop: "90px" }}>

        {/* HERO */}
        <section className="about-hero">
          <div className="about-hero-content">
            <p className="about-eyebrow">{t("about.eyebrow")}</p>

            <h1>
              {t("about.heroTitle1")}
              <span>{t("about.heroTitle2")}</span>
            </h1>

            <div className="about-gold-line" />

            <p className="about-hero-description">{t("about.heroDesc")}</p>
          </div>
        </section>

        {/* OUR STORY (Light Sage — Gold அப்படியே) */}
        <section className="about-story">
          <div className="about-container story-layout">

            <div className="story-content">
              <p className="about-label">{t("about.storyLabel")}</p>

              <h2 className="about-heading">
                {t("about.storyHeading1")}{" "}
                <span>{t("about.storyHeading2")}</span>
              </h2>

              <div className="about-gold-line" />

              <p>{t("about.storyP1")}</p>
              <p>{t("about.storyP2")}</p>
              <p>{t("about.storyP3")}</p>
            </div>

            <div className="story-image-wrap">
              <img
                src="/image/About_Img.png"
                alt="Traditional textile weaving craftsmanship"
              />

              <div className="story-experience-card">
                <strong>31+</strong>
                <span>{t("about.experienceYears")}</span>
              </div>
            </div>

          </div>
        </section>

        {/* COMMITMENT */}
        <section className="about-commitment">
          <div className="about-container commitment-inner">
            <p className="about-label">{t("about.commitmentLabel")}</p>

            <h2>
              {t("about.commitmentHeading1")}
              <span>{t("about.commitmentHeading2")}</span>
            </h2>

            <div className="about-gold-line" />

            <p>{t("about.commitmentP1")}</p>
            <p>{t("about.commitmentP2")}</p>
          </div>
        </section>

      </main>

      <style>{`
        /* =====================================
           NESAVAALARGALIN THOLAN — ABOUT PAGE
           Indigo + Shiny Gold (Story: Light Sage)
        ===================================== */

        .about-page {
          --about-green: #1e6f5c;
          --about-dark: #0d3b2e;
          --about-deep: #092b23;
          --about-gold: #c9a227;
          --about-gold-light: #f5d76e;
          --about-silver: #C9D6DD;
          --about-sage: #EEF3EC;
          --about-text: #16241E;

          width: 100%;
          overflow: hidden;
          color: var(--about-text);
          background: var(--about-sage);
        }

        .about-container {
          width: min(1180px, 88%);
          margin: 0 auto;
        }

        /* =====================================
           SHINY GOLD GRADIENT (Reusable)
        ===================================== */
        .about-gold-shiny {
          background: linear-gradient(
            180deg,
            #C9A227 0%,
            #FFD700 25%,
            #FFF8DC 50%,
            #FFD700 75%,
            #B8860B 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.4));
        }

        /* =====================================
           STORY LABELS (Light Bg — Gold)
        ===================================== */
        .about-label {
          color: var(--about-gold);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
          margin-bottom: 14px;
        }

        /* Hero & Commitment Labels — Silver (Dark Bg) */
        .about-eyebrow,
        .commitment-inner .about-label {
          color: var(--about-silver);
        }

        .about-heading {
          font-family: "Cinzel", serif;
          font-size: clamp(26px, 3.2vw, 40px);
          line-height: 1.3;
          font-weight: 600;
          color: var(--about-dark);
        }

        .about-heading span {
          color: var(--about-gold);
        }

        .about-gold-line {
          width: 70px;
          height: 3px;
          background: linear-gradient(
            90deg,
            var(--about-gold),
            var(--about-gold-light)
          );
          margin: 18px 0;
        }

        /* ================= HERO ================= */
        .about-hero {
          min-height: 380px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 7%;
          background:
            linear-gradient(
              135deg,
              rgba(26, 47, 74, 0.92) 0%,
              rgba(13, 26, 46, 0.88) 100%
            ),
            url("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1800&q=85")
            center / cover no-repeat;
        }

        .about-hero-content {
          max-width: 850px;
          position: relative;
          z-index: 2;
          text-align: center;
        }

        .about-eyebrow {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 4px;
          margin-bottom: 18px;
        }

        .about-hero h1 {
          font-family: "Cinzel", serif;
          font-size: clamp(30px, 4.5vw, 56px);
          line-height: 1.25;
          color: #fff;
          font-weight: 600;
        }

        /* 👇 Tamil-க்கு மட்டும் — Hero Font Size */
        body.lang-ta .about-hero h1 {
          font-size: clamp(24px, 3.2vw, 40px);
          line-height: 1.35;
        }

        /* 👇 Hero Span — Shiny Gold */
        .about-hero h1 span {
          display: block;
          background: linear-gradient(
            180deg,
            #C9A227 0%,
            #FFD700 25%,
            #FFF8DC 50%,
            #FFD700 75%,
            #B8860B 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          filter: drop-shadow(0 0 12px rgba(255, 215, 0, 0.5));
        }

        .about-hero-description {
          max-width: 600px;
          margin: 20px auto 0;
          color: rgba(255, 255, 255, 0.85);
          font-size: 15px;
          line-height: 1.8;
        }

        /* ================= STORY (Light Sage — Gold அப்படியே) ================= */
        .about-story {
          padding: 90px 0;
          background: var(--about-sage);
        }

        .story-layout {
          display: grid;
          grid-template-columns: 1fr 0.9fr;
          align-items: center;
          gap: 60px;
        }

        .story-content p:not(.about-label) {
          font-size: 14px;
          line-height: 1.85;
          margin-bottom: 14px;
          color: #4a5a52;
        }

        .story-image-wrap {
          position: relative;
          height: 460px;
        }

        .story-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 4px;
          border: 2px solid rgba(201, 162, 39, 0.3);
        }

        .story-experience-card {
          position: absolute;
          left: -30px;
          bottom: 30px;
          background: linear-gradient(135deg, #1A2F4A 0%, #0D1A2E 100%);
          color: white;
          padding: 22px 26px;
          min-width: 170px;
          border-left: 4px solid var(--about-gold);
          display: flex;
          flex-direction: column;
          gap: 4px;
          box-shadow: 0 10px 30px rgba(13, 59, 46, 0.3);
        }

        /* 👇 Experience Card "31+" — Shiny Gold */
        .story-experience-card strong {
          font-family: "Cinzel", serif;
          font-size: 38px;
          background: linear-gradient(
            180deg,
            #C9A227 0%,
            #FFD700 25%,
            #FFF8DC 50%,
            #FFD700 75%,
            #B8860B 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
        }

        .story-experience-card span {
          font-size: 11px;
          letter-spacing: 1px;
        }

        /* ================= COMMITMENT (Indigo) ================= */
        .about-commitment {
          padding: 90px 7%;
          background:
            linear-gradient(
              135deg,
              rgba(26, 47, 74, 0.92) 0%,
              rgba(13, 26, 46, 0.88) 100%
            ),
            url("https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1600&q=85")
            center / cover no-repeat;
        }

        .commitment-inner {
  max-width: 1500px;         /* 👈 800px → 1000px (Container Wide) */
          text-align: center;
          margin: 0 auto;
        }

.commitment-inner h2 {
  font-family: "Cinzel", serif;
  color: white;
  font-size: clamp(26px, 3.5vw, 42px);
  line-height: 1.4;

  /* 👇 Center-ஆ (2 Lines) */
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
}

/* Tamil-க்கு மட்டும் — Heading Wide */
body.lang-ta .commitment-inner h2 {
  max-width: 900px;          /* 👈 700px → 900px (Tamil 2 Lines) */
}

        /* 👇 Commitment Span — Shiny Gold */
        .commitment-inner h2 span {
          background: linear-gradient(
            180deg,
            #C9A227 0%,
            #FFD700 25%,
            #FFF8DC 50%,
            #FFD700 75%,
            #B8860B 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          filter: drop-shadow(0 0 12px rgba(255, 215, 0, 0.5));
        }

        .commitment-inner .about-gold-line {
          margin: 20px auto;
        }

        .commitment-inner p:not(.about-label) {
          color: rgba(255, 255, 255, 0.78);
          font-size: 14px;
          line-height: 1.85;
          margin-bottom: 12px;
           max-width: 1500px;   
          
        }

        /* ================= TABLET ================= */
        @media (max-width: 900px) {
          .about-container { width: 90%; }
          .story-layout { gap: 40px; }
          .story-image-wrap { height: 400px; }
        }

        /* ================= MOBILE ================= */
        @media (max-width: 600px) {
          .about-container { width: 88%; }

          .about-hero {
            min-height: 360px;
            padding: 70px 6%;
          }

          .about-hero h1 { font-size: 30px; }
          .about-hero-description { font-size: 13px; }

          .about-story,
          .about-commitment {
            padding: 60px 0;
          }

          .story-layout {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .story-image-wrap {
            height: 320px;
            margin-left: 12px;
          }

          .story-experience-card {
            left: -12px;
            bottom: 18px;
            padding: 16px 18px;
          }

          .about-heading { font-size: 26px; }
          .commitment-inner h2 { font-size: 26px; }

          /* Tamil Mobile — Hero Font Size */
          body.lang-ta .about-hero h1 {
            font-size: 26px;
          }
        }
      `}</style>
    </>
  );
};

export default About;