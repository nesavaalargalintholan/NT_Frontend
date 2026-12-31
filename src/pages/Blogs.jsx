import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useLang } from "../context/LangContext";
import { FaStar, FaYoutube, FaInstagram, FaFacebook, FaGlobe, FaPlay } from "react-icons/fa";

const Blogs = () => {
  const { lang, t } = useLang();
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const [comments, setComments] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [playingId, setPlayingId] = useState(null);
  const wrapperRefs = useRef([]);

  useEffect(() => {
    axios
      .get(`${API}/blogs`)
      .then((res) => {
        if (res.data.success) {
          console.log("BLOGS DATA:", res.data.data);
          setComments(res.data.data);
        }
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const getStarOffset = (index, total) => {
    if (total === 1) return 0;
    if (total === 2) return index === 0 ? 0 : -18;
    if (total === 3) return index === 0 ? 0 : index === 1 ? -18 : -30;
    if (total === 4) return index === 0 ? 0 : index === 1 ? -18 : index === 2 ? -30 : -18;
    if (total === 5) return index === 0 ? 0 : index === 1 ? -18 : index === 2 ? -30 : index === 3 ? -18 : 0;
    return 0;
  };

  // ✅ Language fallback — empty-ஆ இருந்தா மற்ற language காட்டு
  const pickText = (c, keyEn, keyTa) => {
    const en = (c[keyEn] || "").trim();
    const ta = (c[keyTa] || "").trim();
    if (lang === "ta") return ta || en || "";
    return en || ta || "";
  };

  const platformIcon = (p) => {
    if (p === "youtube") return <FaYoutube className="brand-youtube" />;
    if (p === "instagram") return <FaInstagram className="brand-instagram" />;
    if (p === "facebook") return <FaFacebook className="brand-facebook" />;
    return <FaGlobe className="brand-globe" />;
  };

  // ✅ Instagram HTML blockquote-லேர்ந்து URL extract
  const getInstagramUrl = (raw) => {
    if (!raw) return "";
    const s = raw.trim();
    if (/^https?:\/\//i.test(s)) return s;
    const permMatch = s.match(/data-instgrm-permalink=["']([^"']+)["']/i);
    if (permMatch) return permMatch[1].replace(/&amp;/g, "&");
    const urlMatch = s.match(/https?:\/\/(?:www\.)?instagram\.com\/[^\s"'<>]+/i);
    if (urlMatch) return urlMatch[0].replace(/&amp;/g, "&");
    return "";
  };

  const getYouTubeId = (url) => {
    if (!url) return null;
    const u = url.trim();
    const patterns = [
      /youtube\.com\/watch\?.*v=([A-Za-z0-9_-]{11})/,
      /youtube\.com\/embed\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/live\/([A-Za-z0-9_-]{11})/,
      /youtu\.be\/([A-Za-z0-9_-]{11})/,
      /[?&]v=([A-Za-z0-9_-]{11})/,
    ];
    for (const p of patterns) {
      const m = u.match(p);
      if (m) return m[1];
    }
    return null;
  };

  const isDirectVideo = (url) => {
    if (!url) return false;
    return /\.(mp4|webm|ogg)$/i.test(url.trim());
  };

  const isVideoCard = (c, link) => {
    if (c.type !== "link" || !link) return false;
    const url = link.trim();
    if (/youtube\.com|youtu\.be/i.test(url)) return true;
    if (/facebook\.com|fb\.watch/i.test(url)) return true;
    if (/instagram\.com/i.test(url)) return true;
    if (isDirectVideo(url)) return true;
    return ["youtube", "facebook", "instagram"].includes(c.platform);
  };

  const getThumbnail = (c, link) => {
    const ytId = getYouTubeId(link);
    if (ytId) return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
    if (c.thumbnail) return c.thumbnail;
    return null;
  };

  useEffect(() => {
    if (!expandedId && expandedId !== 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (!entry.isIntersecting && index === expandedId) setExpandedId(null);
        });
      },
      { rootMargin: "0px -15% 0px -15%", threshold: 0.1 }
    );
    wrapperRefs.current.forEach((el) => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [expandedId]);

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="goldStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF8DC" />
            <stop offset="30%" stopColor="#FFD700" />
            <stop offset="60%" stopColor="#F5D76E" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
        </defs>
      </svg>

      <section id="blogs" className="section-terracotta">
        <div className="section-inner">
          <p className="label label-gold">{t("blogs.label")}</p>
<h2 className="section-title" style={{ color: "#fff" }}>
  {(() => {
    const title = t("blogs.title") || "";
    const words = title.trim().split(" ");
    if (words.length === 1) return <span className="text-gold-gradient">{title}</span>;
    const last = words.pop();
    return (
      <>
        {words.join(" ")}{" "}
        <span className="text-gold-gradient">{last}</span>
      </>
    );
  })()}
</h2>
          <div className="gold-divider" />
          <p className="section-desc" style={{ color: "rgba(255,255,255,0.8)" }}>
            {t("blogs.description")}
          </p>

          <div className="marquee-container">
            <div className="marquee-track">
              {[...comments, ...comments].map((c, i) => {
                const link = getInstagramUrl(c.link) || c.link || "";
                const isIg = c.platform === "instagram" && /instagram\.com/i.test(link);
                const isVideo = isVideoCard(c, link);
                const isLinkCard = c.type === "link" && !isVideo;
                const isExpanded = expandedId === i;
                const isPlaying = playingId === i;

                // ✅ Fallback text
                const text = pickText(c, "comment_en", "comment_ta");
                const titleText = pickText(c, "link_title", "link_title_ta");

                const ytId = getYouTubeId(link);
                const thumb = getThumbnail(c, link);

                // ✅ Type detection
                const isYouTube = /youtube\.com|youtu\.be/i.test(link);
                const isShorts = /youtube\.com\/shorts\//i.test(link);
                const isYTWatch = isYouTube && !isShorts;
                const isIgPost = isIg && /instagram\.com\/p\//i.test(link);
                const isIgReel = isIg && /instagram\.com\/(reel|reels|tv)/i.test(link);
                const isFbReel = /facebook\.com\/reel|fb\.watch/i.test(link);

                return (
                  <div
                    key={i}
                    data-index={i}
                    ref={(el) => (wrapperRefs.current[i] = el)}
                    className={`comment-wrapper ${isExpanded ? "expanded" : ""}`}
                  >
                    {isVideo ? (
                      <div className={`video-card-wrapper ${isIg ? "ig-card" : ""} ${isIgPost ? "ig-post-card" : ""} ${isShorts ? "shorts-card" : ""}`}>
                        <div className="video-header">
                          <span className="video-platform-logo">
                            {platformIcon(c.platform || (ytId ? "youtube" : "website"))}
                          </span>
                          <span className="video-title" title={titleText}>
                            {titleText}
                          </span>
                        </div>

                        <div className={`video-thumbnail
                          ${isYTWatch ? "yt-watch" : ""}
                          ${isShorts ? "yt-shorts" : ""}
                          ${isIgPost ? "ig-post" : ""}
                          ${isIgReel ? "ig-reel" : ""}
                          ${isFbReel ? "fb-reel" : ""}
                        `}>
                          {isIg ? (
                            <iframe
                              src={`${link.replace(/\/$/, "").split("?")[0]}/embed`}
                              width="100%"
                              height="100%"
                              frameBorder="0"
                              scrolling="no"
                              allowtransparency="true"
                              allowFullScreen
                              className="instagram-embed"
                              title={titleText || "Instagram post"}
                            />
                          ) : isPlaying ? (
                            ytId ? (
                              <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&playsinline=1`}
                                title={titleText || "video"}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                              />
                            ) : isDirectVideo(link) ? (
                              <video
                                src={link}
                                controls
                                autoPlay
                                poster={thumb || undefined}
                                className="video-player"
                              />
                            ) : (
                              <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="video-open-link"
                              >
                                Open in {c.platform || "site"} →
                              </a>
                            )
                          ) : (
                            <>
                              {thumb ? (
                                <img
                                  src={thumb}
                                  alt={titleText || "video thumbnail"}
                                  className="video-thumb-img"
                                  onError={(e) => {
                                    if (!e.target.dataset.fb && ytId) {
                                      e.target.dataset.fb = "1";
                                      e.target.src = `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`;
                                    }
                                  }}
                                />
                              ) : (
                                <a
                                  href={link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="video-no-thumb"
                                >
                                  <span className="video-no-thumb-icon">
                                    {platformIcon(c.platform || "website")}
                                  </span>
                                  <span className="video-no-thumb-text">
                                    {lang === "ta" ? "பார்க்க கிளிக் செய்" : "Click to open"}
                                  </span>
                                  <span className="video-no-thumb-arrow">→</span>
                                </a>
                              )}

                              {thumb && (
                                <button
                                  className="video-play-icon-btn"
                                  onClick={() => {
                                    console.log("Play clicked:", link, "→ ytId:", ytId);
                                    setPlayingId(i);
                                  }}
                                  aria-label="Play video"
                                >
                                  <FaPlay className="play-icon" />
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    ) : isLinkCard ? (
                      <div className="link-card">
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-card-inner"
                        >
                          <div className="link-platform-icon">{platformIcon(c.platform)}</div>
                          <p className="link-title">{titleText}</p>
                          <span className="link-open-btn">Open →</span>
                        </a>
                      </div>
                    ) : (
                      <div className="comment-block">
                        <div className="comment-stars-outer">
                          {[...Array(c.rating || 5)].map((_, s) => (
                            <FaStar
                              key={s}
                              className="star"
                              style={{
                                fill: "url(#goldStarGrad)",
                                transform: `translateY(${getStarOffset(s, c.rating || 5)}px)`,
                              }}
                            />
                          ))}
                        </div>
                        <div className="comment-card">
                          <p className="comment-text">{text}</p>
                          {text?.length > 80 && (
                            <button
                              className="read-more-btn"
                              onClick={() => setExpandedId(isExpanded ? null : i)}
                            >
                              {isExpanded
                                ? lang === "ta" ? "சுருக்கு" : "Shorten"
                                : lang === "ta" ? "மேலும் படிக்க" : "Read More"}
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <style>{`
          .marquee-container { width: 100%; overflow: hidden; margin-top: 40px; position: relative; padding: 20px 0;
            -webkit-mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
            mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%); }
          .marquee-track { display: flex; gap: 28px; width: max-content; animation: marqueeScroll 15s linear infinite; }
          .marquee-track:hover { animation-play-state: paused; }
          @keyframes marqueeScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

          .comment-wrapper { flex-shrink: 0; display: flex; flex-direction: column; align-items: center; width: 360px; transition: width 0.5s ease; }
          .comment-wrapper.expanded { width: 700px; }

          .brand-youtube { color: #FF0000; }
          .brand-instagram { color: #E1306C; }
          .brand-facebook { color: #1877F2; }
          .brand-globe { color: #F5D76E; }

          .comment-block { width: 100%; display: flex; flex-direction: column; align-items: center; margin-top: 150px; }
          .comment-stars-outer { display: flex; justify-content: center; align-items: flex-end; gap: 6px; margin-bottom: 16px; position: relative; height: 70px; }
          .comment-stars-outer .star { font-size: 30px; filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.6)); transition: transform 0.3s ease; }

          .comment-card { width: 100%; height: 180px; background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(245, 215, 110, 0.3); border-radius: 20px; padding: 24px; backdrop-filter: blur(6px); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; position: relative; overflow: hidden; transition: all 0.4s ease; }
          .comment-wrapper.expanded .comment-card { height: auto; min-height: 180px; padding: 32px; }
          .comment-card:hover { border-color: #F5D76E; box-shadow: 0 0 30px rgba(245, 215, 110, 0.3); }
          .comment-text { color: #fff; font-size: 17px; line-height: 1.7; margin: 0; font-family: "Inter", sans-serif; max-width: 100%; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
          .comment-wrapper.expanded .comment-text { -webkit-line-clamp: unset; overflow: visible; }
          .read-more-btn { margin-top: 12px; background: transparent; color: #F5D76E; border: none; font-family: "Cinzel", serif; font-size: 13px; font-weight: 600; cursor: pointer; transition: color 0.3s ease; text-decoration: underline; }
          .read-more-btn:hover { color: #FFD700; letter-spacing: 1px; }

          .link-card { width: 100%; height: 250px; background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(245, 215, 110, 0.3); border-radius: 20px; overflow: hidden; transition: all 0.4s ease; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(6px); }
          .link-card:hover { border-color: #F5D76E; box-shadow: 0 0 30px rgba(245, 215, 110, 0.3); transform: translateY(-6px); }
          .link-card-inner { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 24px; text-decoration: none; width: 100%; height: 100%; }
          .link-platform-icon { font-size: 48px; filter: drop-shadow(0 0 10px rgba(0, 0, 0, 0.25)); }
          .link-title { color: #fff; font-size: 17px; font-weight: 600; text-align: center; margin: 0; font-family: "Cinzel", serif; }
          .link-open-btn { color: #F5D76E; font-family: "Cinzel", serif; font-size: 13px; font-weight: 600; letter-spacing: 1px; }

          .video-card-wrapper { width: 100%; background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(245, 215, 110, 0.3); border-radius: 20px; overflow: hidden; backdrop-filter: blur(6px); transition: all 0.4s ease; margin-top: 190px; }
          .video-card-wrapper.shorts-card { margin-top: 86px; }
          .video-card-wrapper.ig-card { margin-top: 6px; }
          .video-card-wrapper:hover { border-color: #F5D76E; box-shadow: 0 0 30px rgba(245, 215, 110, 0.3); }
          .video-header { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-bottom: 1px solid rgba(245, 215, 110, 0.2); }
          .video-platform-logo {
            font-size: 18px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 34px;
            height: 34px;
            border-radius: 50%;
            background: #ffffff;
            flex-shrink: 0;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
          }
          .video-title { font-family: "Cinzel", serif; font-size: 14px; font-weight: 600; color: #fff; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

          .video-thumbnail { position: relative; width: 100%; height: 180px; display: flex; align-items: center; justify-content: center; background: rgba(13, 59, 46, 0.55); overflow: hidden; }
          .video-thumb-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; }

          /* ✅ YouTube Video (16:9) */
          .video-thumbnail.yt-watch { height: 200px; }

          /* ✅ YouTube Shorts (9:16 vertical) */
          .video-thumbnail.yt-shorts { height: 480px; }
          .video-thumbnail.yt-shorts .video-thumb-img { object-fit: contain; background: #000; }

          /* ✅ Instagram Post */
          .video-thumbnail.ig-post { height: 520px; background: #fff; }
          .video-card-wrapper.ig-post-card { margin-top: 50px; }

          /* ✅ Instagram Reel */
          .video-thumbnail.ig-reel { height: 615px; background: #fff; }

          /* ✅ Facebook Reel */
          .video-thumbnail.fb-reel { height: 480px; background: #fff; }

          .instagram-embed { width: 100%; height: 100%; border: none; background: #fff; }

          .video-no-thumb { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; text-decoration: none; color: #F5D76E; font-family: "Cinzel", serif; transition: transform 0.3s ease; }
          .video-no-thumb:hover { transform: scale(1.05); }
          .video-no-thumb-icon { font-size: 42px; filter: drop-shadow(0 0 12px rgba(0,0,0,0.4)); }
          .video-no-thumb-text { font-size: 13px; font-weight: 600; letter-spacing: 1px; }
          .video-no-thumb-arrow { font-size: 20px; }

.video-play-icon-btn {
  position: relative;
  z-index: 2;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  color: #9A5232;              /* 👈 section terracotta (icon) */
  border: 2px solid #F5D76E;
  cursor: pointer;
  box-shadow: 0 0 25px rgba(0,0,0,0.45);
  transition: all 0.3s ease;
}
.video-play-icon-btn .play-icon { font-size: 22px; margin-left: 3px; }
.video-play-icon-btn:hover {
  background: #9A5232;         /* 👈 terracotta bg */
  color: #ffffff;              /* 👈 white icon */
  transform: scale(1.1);
}

          .video-player { width: 100%; height: 100%; object-fit: cover; }
          .video-open-link { color: #F5D76E; font-family: "Cinzel", serif; font-weight: 600; text-decoration: underline; }

          .video-thumbnail iframe { position: absolute; inset: 0; width: 100%; height: 100%; }

          @media (max-width: 600px) {
            .comment-wrapper { width: 260px; }
            .comment-wrapper.expanded { width: 90vw; }
            .comment-block { margin-top: 90px; }
            .comment-card { height: 160px; padding: 16px; }
            .comment-stars-outer .star { font-size: 22px; }
            .comment-text { font-size: 14px; }
            .link-card { height: 200px; }
            .video-card-wrapper { margin-top: 72px; }
            .video-card-wrapper.shorts-card { margin-top: 72px; }
            .video-card-wrapper.ig-card { margin-top: 6px; }
            .video-thumbnail { height: 140px; }
            .video-thumbnail.yt-watch { height: 160px; }
            .video-thumbnail.yt-shorts { height: 380px; }
            .video-thumbnail.ig-post { height: 460px; }
            .video-thumbnail.ig-reel { height: 520px; }
            .video-thumbnail.fb-reel { height: 380px; }
            .video-play-icon-btn { width: 52px; height: 52px; }
            .video-play-icon-btn .play-icon { font-size: 18px; }
          }
        `}</style>
      </section>
    </>
  );
};

export default Blogs;