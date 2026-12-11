import React from "react";
import { useLang } from "../context/LangContext";
import { FiAward, FiCpu, FiLink, FiShield } from "react-icons/fi";

export default function Home() {
  const { t } = useLang();

    const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section id="home" className="section-hero">
        <div className="hero-weave-texture"></div>

        <div className="section-inner hero-inner">
          <p className="hero-label">{t("hero.label")}</p>
          <h1 className="hero-title">
            {t("hero.title").split(" ")[0]}{" "}
            <span className="text-gold-gradient">
              {t("hero.title").split(" ").slice(1).join(" ")}
            </span>
          </h1>
          <div className="gold-divider hero-divider" />
          <p className="hero-sub">{t("hero.tagline")}</p>
          <p className="hero-intro">{t("hero.intro")}</p>

<div className="hero-btns">
  <button className="btn-gold" onClick={() => scrollTo("services")}>
    {t("hero.ctaPrimary")}
  </button>
  <button className="btn-outline-gold" onClick={() => scrollTo("contact")}>
    {t("hero.ctaSecondary")}
  </button>
</div>
        </div>

        <div className="hero-visual">
          <div className="hero-blob hero-blob-back"></div>
          <div className="hero-blob"></div>
          <div className="hero-video-wrap">
            <video
              className="hero-video"
              src="/video/ross.mp4"
              autoPlay
              loop
              muted
              playsInline
              onLoadedMetadata={(e) => { e.target.playbackRate = 0.5; }}
            />
          </div>
          <div className="hero-float-dot hero-dot-one"></div>
          <div className="hero-float-dot hero-dot-two"></div>
          <div className="hero-float-dot hero-dot-three"></div>
        </div>
      </section>

      {/* ================= FEATURES (4 Containers) ================= */}
      <div className="features-section">
        <div className="features-inner">
          
          <div className="feature-card">
            <div className="feature-icon"><FiAward /></div>
            <div className="feature-text">
              <h3>{t("features.qualityTitle")}</h3>
              <p>{t("features.qualityDesc")}</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><FiCpu /></div>
            <div className="feature-text">
              <h3>{t("features.techTitle")}</h3>
              <p>{t("features.techDesc")}</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><FiLink /></div>
            <div className="feature-text">
              <h3>{t("features.globalTitle")}</h3>
              <p>{t("features.globalDesc")}</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon"><FiShield /></div>
            <div className="feature-text">
              <h3>{t("features.serviceTitle")}</h3>
              <p>{t("features.serviceDesc")}</p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}