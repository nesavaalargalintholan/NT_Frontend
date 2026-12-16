import React from "react";
import { useLang } from "../context/LangContext";

export const Services = () => {
  const { t } = useLang();

  const services = [
    { key: "jacquard", img: "/image/Thari_14.jpg", size: "bento-large" },
    { key: "newSales", img: "/image/Thari_2.jpg", size: "bento-small" },
    { key: "secondHand", img: "/image/Thari_1.jpg", size: "bento-small" },
    { key: "newRagam", img: "/image/Thari_17.webp", size: "bento-wide" },
    { key: "oldRagam", img: "/image/Thari_12.jpg", size: "bento-small" },
      { key: "extraWide", img: "/image/Thari_16.jpg", size: "bento-wide" },  // 👈 புது card (நடுவுல)

    { key: "complete", img: "/image/Thari_6.jpg", size: "bento-small" },
  ];

  return (
    <section id="services" className="section-green">
      <div className="section-inner">
        <p className="label label-gold">{t("services.label")}</p>
        <h2 className="section-title" style={{ color: "#fff" }}>
          {t("services.title").split(" ")[0]}{" "}
          <span className="text-gold-gradient">
            {t("services.title").split(" ").slice(1).join(" ")}
          </span>
        </h2>
        <div className="gold-divider" />
        <p className="section-desc" style={{ color: "rgba(255,255,255,0.7)" }}>
          {t("services.description")}
        </p>

        <div className="bento-grid">
          {services.map((service) => (
            <div key={service.key} className={`bento-card ${service.size}`}>
              <img
                src={service.img}
                alt={t(`services.items.${service.key}.title`)}
                className="bento-image"
                loading="lazy"
              />
              <div className="bento-overlay">
                <div className="bento-icon">
                  <span className="star-glow">✦</span>
                </div>
                <h3>{t(`services.items.${service.key}.title`)}</h3>
                <p>{t(`services.items.${service.key}.desc`)}</p>
              </div>
            </div>
          ))}
        </div>
        
<div className="explore-more-wrap">
  <button
    className="btn-frame-only"
    type="button"
    onClick={() => {
      // Your action
    }}
  >
    {/* Glass Sweep Layer (frame-க்கு உள்ளே மட்டும்) */}
    <span className="btn-glass-sweep" aria-hidden="true" />

    {/* Ornamental SVG Frame */}
    <svg
      className="btn-ornament-frame"
      viewBox="0 0 420 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldMetal" x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFF0B0" />
          <stop offset="18%" stopColor="#C9A227" />
          <stop offset="38%" stopColor="#80601D" />
          <stop offset="52%" stopColor="#F5D76E" />
          <stop offset="72%" stopColor="#9A7425" />
          <stop offset="100%" stopColor="#E8C76A" />
        </linearGradient>
      </defs>

      {/* Main Outer Frame */}
      <path
        d="M48 25 C25 18 20 38 29 48 C39 60 19 72 28 88 C34 101 45 104 62 103 L358 103 C375 104 386 101 392 88 C401 72 381 60 391 48 C400 38 395 18 372 25 L265 25 C242 25 238 16 227 12 C215 4 205 4 193 12 C182 16 178 25 155 25 Z"
        fill="none"
        stroke="url(#goldMetal)"
        strokeWidth="3"
      />

      {/* Inner Engraved Border */}
      <path
        d="M52 34 C37 30 33 42 39 51 C47 65 34 76 39 86 Q44 94 61 94 H359 Q376 94 381 86 C386 76 373 65 381 51 C387 42 383 30 368 34 H260 C240 34 232 25 210 24 C188 25 180 34 160 34 Z"
        fill="none"
        stroke="#C9A227"
        strokeWidth="1.3"
      />

      {/* Left Decorative Curves */}
      <g fill="none" stroke="url(#goldMetal)" strokeWidth="2.5">
        <path d="M48 27 C30 10 15 32 31 43 C44 51 54 35 43 34 C34 33 35 43 42 43" />
        <path d="M36 63 C14 60 22 91 43 88 C57 86 54 70 43 71 C34 72 37 81 44 80" />
        <path d="M48 96 Q65 107 77 96 Q90 87 103 96" />
        <path d="M65 26 Q95 40 117 27" />
      </g>

      {/* Right Decorative Curves */}
      <g fill="none" stroke="url(#goldMetal)" strokeWidth="2.5">
        <path d="M372 27 C390 10 405 32 389 43 C376 51 366 35 377 34 C386 33 385 43 378 43" />
        <path d="M384 63 C406 60 398 91 377 88 C363 86 366 70 377 71 C386 72 383 81 376 80" />
        <path d="M372 96 Q355 107 343 96 Q330 87 317 96" />
        <path d="M355 26 Q325 40 303 27" />
      </g>

      {/* Top Royal Crest */}
      <g fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M210 24 C197 12 198 2 207 2 C217 7 218 16 210 24" />
        <path d="M210 24 C223 12 222 2 213 2" />
        <path d="M198 19 Q178 4 169 14 Q183 13 191 27" />
        <path d="M222 19 Q242 4 251 14 Q237 13 229 27" />
        <path d="M190 23 Q170 29 161 18" />
        <path d="M230 23 Q250 29 259 18" />
        <path d="M199 27 Q210 34 221 27" />
        <path d="M210 13 L210 29" />
      </g>

      {/* Crest Jewel */}
      <path d="M210 10 L216 18 L210 27 L204 18 Z" fill="#FFD978" stroke="#9A7425" strokeWidth="1.5" />

      {/* Bottom Ornament */}
      <g fill="none" stroke="#C9A227" strokeWidth="2">
        <path d="M165 103 Q184 108 194 110 Q201 115 210 110 Q219 115 226 110 Q240 108 255 103" />
        <path d="M198 105 Q210 98 222 105" />
      </g>
    </svg>

    {/* Text + Arrow */}
    <span className="btn-text">{t("services.exploreBtn")}</span>
    <span className="btn-arrow">➤</span>
  </button>
</div>
        
      </div>
      
    </section>

    
  );
};

export default Services;