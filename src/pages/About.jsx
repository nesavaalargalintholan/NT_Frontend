import React from "react";
import { useLang } from "../context/LangContext";

export const About = () => {
  const { t } = useLang();

  return (
    <section id="about" className="section-ivory">
      <div className="section-inner">
        <p className="label">OUR STORY</p>
        <h2 className="section-title">
          The <span className="text-gold-gradient">Thari</span> Story
        </h2>
        <div className="gold-divider" />
        <p className="section-desc">{t("about.description")}</p>

        <div className="stat-grid">
          {[
            { num: "25+", label: "Years of Craft" },
            { num: "500+", label: "Artisan Weavers" },
            { num: "10K+", label: "Pieces Woven" },
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <div className="stat-num text-gold-gradient">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};