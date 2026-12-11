import React from "react";
import { useLang } from "../context/LangContext";

export const Blogs = () => {
  const { t } = useLang();

  return (
    <section id="blogs" className="section-terracotta">
      <div className="section-inner">
        <p className="label label-gold">FROM THE LOOM</p>
        <h2 className="section-title" style={{ color: "#fff" }}>
          Our <span className="text-gold-gradient">Blog</span>
        </h2>
        <div className="gold-divider" />
        <p className="section-desc" style={{ color: "rgba(255,255,255,0.8)" }}>
          {t("blogs.description")}
        </p>

        <div className="blog-grid">
          {[
            { title: "The Art of Natural Dyeing", tag: "Craft" },
            { title: "Why Handloom Matters Today", tag: "Heritage" },
            { title: "Caring for Your Saree", tag: "Guide" },
          ].map((b, i) => (
            <div key={i} className="blog-card">
              <span className="blog-tag">{b.tag}</span>
              <h3>{b.title}</h3>
              <p className="blog-read">Read more →</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};