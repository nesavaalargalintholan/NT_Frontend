import React from "react";
import { useLang } from "../context/LangContext";

export const Contact = () => {
  const { t } = useLang();

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/YOUR_USERNAME/",
      colorClass: "social-instagram",
      icon: (
        <>
          {/* Default — White */}
          <svg className="icon-default" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
          </svg>

          {/* Hover — Gradient */}
          <svg className="icon-gradient" viewBox="0 0 24 24" fill="none">
            <defs>
              <linearGradient id="instaGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f09433" />
                <stop offset="25%" stopColor="#e6683c" />
                <stop offset="50%" stopColor="#dc2743" />
                <stop offset="75%" stopColor="#cc2366" />
                <stop offset="100%" stopColor="#bc1888" />
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#instaGrad)" strokeWidth="1.7" />
            <circle cx="12" cy="12" r="4" stroke="url(#instaGrad)" strokeWidth="1.7" />
            <circle cx="17.5" cy="6.8" r="1" fill="url(#instaGrad)" />
          </svg>
        </>
      )
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/YOUR_PAGE",
      colorClass: "social-facebook",   // 👈
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z" />
        </svg>
      )
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/YOUR_PHONE_NUMBER",
      colorClass: "social-whatsapp",   // 👈
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M9 8.5c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.7 1.7c.1.2 0 .4-.1.6l-.6.7c-.2.2-.1.4 0 .6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.6.5-1-.2-2.3-.8-3.6-1.9-1.1-.9-1.9-2.1-2.2-3.1-.3-1 .1-2.3.5-2.9Z" fill="currentColor" />
        </svg>
      )
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@YOUR_CHANNEL",
      colorClass: "social-youtube",    // 👈
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="2" y="5" width="20" height="14" rx="4" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10 9l5 3-5 3V9z" fill="currentColor" />
        </svg>
      )
    }
  ];

  return (
    <section id="contact" className="section-gold">
      <div className="section-inner contact-inner">

        {/* CONTACT HEADING */}
        <div className="contact-heading">

          <p className="label contact-label">
            {t("contact.label")}
          </p>

          <h2 className="section-title contact-title">
            {t("contact.title").split(" ")[0]}{" "}
            <span className="contact-connect-emerald">
              {t("contact.title").split(" ").slice(1).join(" ")}
            </span>
          </h2>

        </div>

        {/* SOCIAL MEDIA */}
        <div className="contact-social">

          <p className="contact-social-title">
            {t("contact.socialTitle")}
          </p>

          <p className="contact-social-subtitle">
            {t("contact.socialSubtitle")}
          </p>

          <div className="contact-social-links">

            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`contact-social-link ${social.colorClass}`}  // 👈 class add
                aria-label={`Visit ${social.name}`}
                title={social.name}
              >
                <span className="contact-social-circle">
                  <span className="contact-social-icon">
                    {social.icon}
                  </span>
                </span>

                <span className="contact-social-name">
                  {social.name}
                </span>
              </a>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;