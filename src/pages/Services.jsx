import React from "react";
import { useLang } from "../context/LangContext";

export const Services = () => {
  const { t } = useLang();

  return (
    <section id="services" className="section-green">
      <div className="section-inner">
        <p className="label label-gold">WHAT WE OFFER</p>
        <h2 className="section-title" style={{ color: "#fff" }}>
          Our <span className="text-gold-gradient">Services</span>
        </h2>
        <div className="gold-divider" />
        <p className="section-desc" style={{ color: "rgba(255,255,255,0.7)" }}>
          {t("services.description")}
        </p>

        <div className="service-grid">
          {["products", "custom", "bulk", "wholesale", "repair"].map((key) => (
            <div key={key} className="service-card">
              <div className="service-icon text-gold-gradient">✦</div>
              <h3>{t(`services.items.${key}.title`)}</h3>
              <p>{t(`services.items.${key}.desc`)}</p>
              <button className="service-btn">
                {t("services.requestBtn")} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};