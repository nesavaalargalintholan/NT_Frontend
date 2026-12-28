import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLang } from "../context/LangContext";
import { FaStar } from "react-icons/fa";

const Blogs = () => {
  const { lang, t } = useLang();
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const [comments, setComments] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/blogs`)
      .then((res) => {
        if (res.data.success) setComments(res.data.data);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <section id="blogs" className="section-terracotta">
      <div className="section-inner">
        <p className="label label-gold">{t("blogs.label")}</p>
        <h2 className="section-title" style={{ color: "#fff" }}>
          Our <span className="text-gold-gradient">Blog</span>
        </h2>
        <div className="gold-divider" />
        <p className="section-desc" style={{ color: "rgba(255,255,255,0.8)" }}>
          {t("blogs.description")}
        </p>

        {/* Marquee Container */}
        <div className="marquee-container">
          <div className="marquee-track">
            {[...comments, ...comments].map((c, i) => (
              <div key={i} className="comment-card">
                <div className="comment-stars">
                  {[...Array(c.rating || 5)].map((_, s) => (
                    <FaStar key={s} />
                  ))}
                </div>
                <p className="comment-text">
                  {lang === "ta" ? c.comment_ta : c.comment_en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .marquee-container {
          width: 100%;
          overflow: hidden;
          margin-top: 40px;
          position: relative;
          padding: 20px 0;
        }

        .marquee-track {
          display: flex;
          gap: 28px;
          width: max-content;
          animation: marqueeScroll 15s linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes marqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        /* ===== Comment Card — Vertical Rectangle ===== */
        .comment-card {
          flex-shrink: 0;
          width: 360px;
          height: 420px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(245, 215, 110, 0.3);
          border-radius: 20px;
          padding: 28px 24px;
          backdrop-filter: blur(6px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
          overflow: hidden;
          transition: transform 0.4s ease;
        }

        .comment-card:hover {
          transform: translateY(-8px) scale(1.02);
          border-color: #F5D76E;
          box-shadow: 0 0 30px rgba(245, 215, 110, 0.3);
        }

        /* ===== Stars — Arch Shape ===== */
        .comment-stars {
          display: flex;
          justify-content: center;
          align-items: flex-end;
          gap: 6px;
          margin-bottom: 24px;
          font-size: 26px;
          color: #FFD700;
          position: relative;
          height: 60px;
        }

        .comment-stars svg {
          position: relative;
          filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.5));
          transition: transform 0.3s ease;
        }

        /* Arch — ஒவ்வொரு Star-க்கும் Offset */
        .comment-stars svg:nth-child(1) {
          transform: translateY(0);
        }
        .comment-stars svg:nth-child(2) {
          transform: translateY(-12px);
        }
        .comment-stars svg:nth-child(3) {
          transform: translateY(-20px);
        }
        .comment-stars svg:nth-child(4) {
          transform: translateY(-12px);
        }
        .comment-stars svg:nth-child(5) {
          transform: translateY(0);
        }

        .comment-card:hover .comment-stars svg {
          transform: translateY(-6px) scale(1.15);
        }

        /* ===== Comment Text — Big Font ===== */
        .comment-text {
          color: #fff;
          font-size: 17px;
          line-height: 1.7;
          margin: 0;
          font-family: "Inter", sans-serif;
          max-width: 100%;
          display: -webkit-box;
          -webkit-line-clamp: 6;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        @media (max-width: 600px) {
          .comment-card {
            width: 260px;
            height: 320px;
            padding: 20px 16px;
          }
          .comment-stars {
            font-size: 20px;
            height: 50px;
          }
          .comment-text {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
};

export default Blogs;