import React from "react";
import { useLang } from "../context/LangContext";
import { FiPhone, FiMail, FiClock, FiMapPin } from "react-icons/fi";

export const Contact = () => {
  const { t } = useLang();

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/YOUR_USERNAME/",
      colorClass: "social-instagram",
      icon: (
        <>
          <svg className="icon-default" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
          </svg>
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
      colorClass: "social-facebook",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z" />
        </svg>
      )
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/YOUR_PHONE_NUMBER",
      colorClass: "social-whatsapp",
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
      colorClass: "social-youtube",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="2" y="5" width="20" height="14" rx="4" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10 9l5 3-5 3V9z" fill="currentColor" />
        </svg>
      )
    }
  ];

  const contactDetails = [
    {
      icon: <FiPhone />,
      title: t("contact.phone"),
      value: "+91 80566 41551",
      href: "tel:+918056641551",
    },
    {
      icon: <FiMail />,
      title: t("contact.email"),
      value: "nesavaalargalintholan@gmail.com",
      href: "mailto:nesavaalargalintholan@gmail.com",
    },
    {
      icon: <FiClock />,
      title: t("contact.hours"),
      value: t("contact.hoursValue"),
      href: null,
    },
  ];

  return (
    <section id="contact" className="section-gold">
      <div className="section-inner contact-inner">

        {/* CONTACT HEADING */}
        <div className="contact-heading">
          <p className="label contact-label">{t("contact.label")}</p>
          <h2 className="section-title contact-title">
            {t("contact.title").split(" ")[0]}{" "}
            <span className="contact-connect-emerald">
              {t("contact.title").split(" ").slice(1).join(" ")}
            </span>
          </h2>
        </div>

        {/* SOCIAL MEDIA */}
        <div className="contact-social">
          <p className="contact-social-title">{t("contact.socialTitle")}</p>
          <p className="contact-social-subtitle">{t("contact.socialSubtitle")}</p>
          <div className="contact-social-links">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`contact-social-link ${social.colorClass}`}
                aria-label={`Visit ${social.name}`}
                title={social.name}
              >
                <span className="contact-social-circle">
                  <span className="contact-social-icon">{social.icon}</span>
                </span>
                <span className="contact-social-name">{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* ================= CONTACT INFO HEADING ================= */}
<div className="contact-details-heading">
  <p className="contact-details-title">{t("contact.detailsTitle")}</p>
  <p className="contact-details-subtitle">{t("contact.detailsSubtitle")}</p>
</div>

        {/* ================= CONTACT INFO (Phone, Mail, Hours) ================= */}
        <div className="contact-details">
          {contactDetails.map((item, i) => (
            <a
              key={i}
              href={item.href || "#"}
              className="contact-detail-card"
              onClick={(e) => { if (!item.href) e.preventDefault(); }}
            >
              <span className="contact-detail-icon">{item.icon}</span>
              <span className="contact-detail-text">
                <span className="contact-detail-title">{item.title}</span>
                <span className="contact-detail-value">{item.value}</span>
              </span>
            </a>
          ))}
        </div>

        {/* ================= MAP + LOCATION HEADING ================= */}
<div className="contact-map-heading">
  <p className="contact-map-title">{t("contact.mapTitle")}</p>
  <p className="contact-map-subtitle">{t("contact.mapSubtitle")}</p>
</div>

        {/* ================= MAP + LOCATION ================= */}
        <div className="contact-map-location">
          <div className="contact-map">
            <iframe
              title="Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.203875912197!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAxJzAwLjUiTiA3NsKwNTcnMjEuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="contact-location">
            <div className="contact-location-icon"><FiMapPin /></div>
            <h3 className="contact-location-title">{t("contact.addressTitle")}</h3>
            <p className="contact-location-text">{t("contact.address")}</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;