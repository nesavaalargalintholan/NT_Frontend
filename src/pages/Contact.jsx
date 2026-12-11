import React from "react";
import { useLang } from "../context/LangContext";

export const Contact = () => {
  const { t } = useLang();

  return (
    <section id="contact" className="section-gold">
      <div className="section-inner" style={{ textAlign: "center" }}>
        <p className="label" style={{ color: "var(--text)" }}>
          GET IN TOUCH
        </p>
        <h2 className="section-title" style={{ color: "var(--text)" }}>
          Let's <span style={{ color: "var(--primary-dark)" }}>Connect</span>
        </h2>
        <div className="gold-divider" style={{ background: "var(--primary-dark)" }} />
        <p className="section-desc" style={{ color: "var(--text)", marginBottom: 30 }}>
          {t("contact.description")}
        </p>
        <button className="btn-green-solid">{t("form.submit")}</button>
      </div>
    </section>
  );
};