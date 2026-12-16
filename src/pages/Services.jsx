import React from "react";
import { useLang } from "../context/LangContext";

export const Services = () => {
  const { t } = useLang();

  const services = [
    { key: "jacquard", img: "/image/Thari_1.jpg", size: "bento-large" },
    { key: "newSales", img: "/image/Thari_2.jpg", size: "bento-small" },
    { key: "secondHand", img: "/image/Thari_3.jpg", size: "bento-small" },
    { key: "newRagam", img: "/image/Thari_4.jpg", size: "bento-wide" },
    { key: "oldRagam", img: "/image/Thari_5.jpg", size: "bento-small" },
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
      </div>
    </section>
  );
};

export default Services;