import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "Services", "About", "Partners", "Contact"];

const SERVICES = [
  {
    icon: "🎙️",
    title: "Audio Visual Solutions",
    desc: "State-of-the-art AV equipment and technical expertise for any scale of event.",
  },
  {
    icon: "📡",
    title: "Live Web Streaming",
    desc: "High-quality live streaming to global audiences with zero compromise on clarity.",
  },
  {
    icon: "🔬",
    title: "Live Surgery Workshops",
    desc: "Specialized medical event streaming with precision video relay systems.",
  },
  {
    icon: "🛰️",
    title: "Satellite Symposia",
    desc: "Seamless satellite broadcast solutions for international symposia and summits.",
  },
  {
    icon: "🏛️",
    title: "Exhibition Services",
    desc: "Full-scale exhibition setup with dynamic display and presentation technology.",
  },
  {
    icon: "🎓",
    title: "Convocations & Seminars",
    desc: "Dignified ceremony production with professional sound and visual staging.",
  },
];

const EVENTS = [
  "Conferences",
  "Symposiums",
  "Convocations",
  "Seminars",
  "Product Launches",
  "Surgical Workshops",
  "Corporate Events",
  "Award Ceremonies",
];

const PARTNERS = [
  "Novartis Pharma",
  "Eli Lilly",
  "Bayer",
  "Alcon",
  "Getz Pharma",
  "Ferozsons",
  "Kobec",
  "Angelini",
  "CCL",
  "Pacific Pharma",
  "Maple Pharma",
  "Efroz Chemicals",
  "Medisure Laboratories",
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimSection({ children, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
      }}
    >
      {children}
    </div>
  );
}

export default function AudexWebsite() {
  const [activeNav, setActiveNav] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      setSent(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }
  };

  const styles = {
    root: {
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#0a0a0f",
      color: "#f0ede8",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 5%",
      height: "72px",
      background: scrolled ? "rgba(10,10,15,0.97)" : "transparent",
      borderBottom: scrolled ? "1px solid rgba(255,100,0,0.15)" : "none",
      transition: "background 0.4s, border-bottom 0.4s",
      backdropFilter: scrolled ? "blur(12px)" : "none",
    },
    logoArea: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },
    logoImg: {
      height: "46px",
      width: "46px",
      objectFit: "contain",
      filter: "drop-shadow(0 0 8px rgba(255,80,0,0.5))",
    },
    logoText: {
      fontSize: "22px",
      fontWeight: "700",
      letterSpacing: "3px",
      background: "linear-gradient(90deg, #ff6a00, #ee0979)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      fontFamily: "'Georgia', serif",
    },
    navLinks: {
      display: "flex",
      gap: "36px",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navLink: (active) => ({
      cursor: "pointer",
      fontSize: "13px",
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: active ? "#ff6a00" : "#ccc",
      borderBottom: active ? "2px solid #ff6a00" : "2px solid transparent",
      paddingBottom: "2px",
      transition: "color 0.3s, border-color 0.3s",
      fontFamily: "'Trebuchet MS', sans-serif",
    }),
    hero: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: "0 6%",
      position: "relative",
      overflow: "hidden",
    },
    heroBg: {
      position: "absolute",
      inset: 0,
      background:
        "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(255,80,0,0.13) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(238,9,121,0.08) 0%, transparent 60%)",
      zIndex: 0,
    },
    heroGrid: {
      position: "absolute",
      inset: 0,
      backgroundImage:
        "linear-gradient(rgba(255,106,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,106,0,0.05) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
      zIndex: 0,
    },
    heroContent: {
      position: "relative",
      zIndex: 1,
      maxWidth: "800px",
    },
    heroTag: {
      display: "inline-block",
      background: "rgba(255,106,0,0.12)",
      border: "1px solid rgba(255,106,0,0.3)",
      color: "#ff6a00",
      padding: "6px 20px",
      borderRadius: "40px",
      fontSize: "11px",
      letterSpacing: "3px",
      textTransform: "uppercase",
      marginBottom: "28px",
      fontFamily: "'Trebuchet MS', sans-serif",
    },
    heroTitle: {
      fontSize: "clamp(42px, 7vw, 88px)",
      fontWeight: "300",
      lineHeight: 1.05,
      marginBottom: "24px",
      letterSpacing: "-1px",
    },
    heroTitleBold: {
      display: "block",
      fontWeight: "800",
      background: "linear-gradient(90deg, #ff6a00 0%, #ee0979 60%, #ff6a00 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundSize: "200% auto",
      animation: "shimmer 4s linear infinite",
    },
    heroSub: {
      fontSize: "clamp(15px, 2vw, 18px)",
      color: "#a09890",
      lineHeight: 1.8,
      maxWidth: "600px",
      margin: "0 auto 40px",
      fontFamily: "'Trebuchet MS', sans-serif",
      fontWeight: "300",
    },
    heroCta: {
      display: "inline-block",
      padding: "14px 40px",
      background: "linear-gradient(135deg, #ff6a00, #ee0979)",
      color: "#fff",
      borderRadius: "4px",
      fontSize: "13px",
      letterSpacing: "2px",
      textTransform: "uppercase",
      fontFamily: "'Trebuchet MS', sans-serif",
      cursor: "pointer",
      border: "none",
      boxShadow: "0 8px 32px rgba(255,106,0,0.35)",
      transition: "transform 0.2s, box-shadow 0.2s",
    },
    section: {
      padding: "100px 6%",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    sectionLabel: {
      fontSize: "11px",
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: "#ff6a00",
      fontFamily: "'Trebuchet MS', sans-serif",
      marginBottom: "16px",
    },
    sectionTitle: {
      fontSize: "clamp(28px, 4vw, 46px)",
      fontWeight: "700",
      marginBottom: "16px",
      lineHeight: 1.15,
    },
    sectionSub: {
      fontSize: "16px",
      color: "#888",
      lineHeight: 1.8,
      maxWidth: "540px",
      fontFamily: "'Trebuchet MS', sans-serif",
      marginBottom: "60px",
    },
    divider: {
      width: "60px",
      height: "3px",
      background: "linear-gradient(90deg, #ff6a00, #ee0979)",
      marginBottom: "20px",
      borderRadius: "2px",
    },
    servicesGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      gap: "24px",
    },
    serviceCard: {
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,106,0,0.12)",
      borderRadius: "8px",
      padding: "36px 28px",
      transition: "border-color 0.3s, transform 0.3s, background 0.3s",
      cursor: "default",
    },
    serviceIcon: {
      fontSize: "36px",
      marginBottom: "18px",
      display: "block",
    },
    serviceTitle: {
      fontSize: "18px",
      fontWeight: "700",
      marginBottom: "12px",
      letterSpacing: "0.5px",
    },
    serviceDesc: {
      fontSize: "14px",
      color: "#888",
      lineHeight: 1.8,
      fontFamily: "'Trebuchet MS', sans-serif",
    },
    aboutSection: {
      background: "rgba(255,106,0,0.03)",
      borderTop: "1px solid rgba(255,106,0,0.1)",
      borderBottom: "1px solid rgba(255,106,0,0.1)",
    },
    aboutInner: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "100px 6%",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "80px",
      alignItems: "center",
    },
    statBox: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "24px",
      marginTop: "40px",
    },
    stat: {
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,106,0,0.15)",
      borderRadius: "8px",
      padding: "28px 20px",
      textAlign: "center",
    },
    statNum: {
      fontSize: "40px",
      fontWeight: "800",
      background: "linear-gradient(90deg, #ff6a00, #ee0979)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      lineHeight: 1,
      marginBottom: "6px",
    },
    statLabel: {
      fontSize: "12px",
      color: "#777",
      letterSpacing: "1.5px",
      textTransform: "uppercase",
      fontFamily: "'Trebuchet MS', sans-serif",
    },
    eventsWrap: {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
    },
    eventTag: {
      padding: "8px 20px",
      border: "1px solid rgba(255,106,0,0.3)",
      borderRadius: "40px",
      fontSize: "13px",
      color: "#ccc",
      fontFamily: "'Trebuchet MS', sans-serif",
      letterSpacing: "0.5px",
    },
    partnersSection: {
      padding: "100px 6%",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    partnersGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
      gap: "16px",
      marginTop: "48px",
    },
    partnerCard: {
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "6px",
      padding: "20px",
      textAlign: "center",
      fontSize: "13px",
      fontFamily: "'Trebuchet MS', sans-serif",
      color: "#aaa",
      letterSpacing: "0.5px",
      transition: "border-color 0.3s, color 0.3s",
    },
    contactSection: {
      background: "rgba(255,106,0,0.03)",
      borderTop: "1px solid rgba(255,106,0,0.1)",
    },
    contactInner: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "100px 6%",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "80px",
    },
    inputStyle: {
      width: "100%",
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,106,0,0.2)",
      borderRadius: "4px",
      padding: "14px 16px",
      color: "#f0ede8",
      fontSize: "14px",
      fontFamily: "'Trebuchet MS', sans-serif",
      outline: "none",
      marginBottom: "16px",
      boxSizing: "border-box",
      transition: "border-color 0.3s",
    },
    textareaStyle: {
      width: "100%",
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,106,0,0.2)",
      borderRadius: "4px",
      padding: "14px 16px",
      color: "#f0ede8",
      fontSize: "14px",
      fontFamily: "'Trebuchet MS', sans-serif",
      outline: "none",
      marginBottom: "20px",
      boxSizing: "border-box",
      resize: "vertical",
      minHeight: "130px",
      transition: "border-color 0.3s",
    },
    submitBtn: {
      width: "100%",
      padding: "14px",
      background: "linear-gradient(135deg, #ff6a00, #ee0979)",
      color: "#fff",
      border: "none",
      borderRadius: "4px",
      fontSize: "13px",
      letterSpacing: "2px",
      textTransform: "uppercase",
      fontFamily: "'Trebuchet MS', sans-serif",
      cursor: "pointer",
      transition: "opacity 0.3s",
    },
    infoItem: {
      display: "flex",
      alignItems: "flex-start",
      gap: "16px",
      marginBottom: "32px",
    },
    infoIcon: {
      width: "42px",
      height: "42px",
      background: "rgba(255,106,0,0.12)",
      border: "1px solid rgba(255,106,0,0.25)",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
      flexShrink: 0,
    },
    infoText: {
      fontSize: "14px",
      color: "#888",
      fontFamily: "'Trebuchet MS', sans-serif",
      lineHeight: 1.7,
    },
    footer: {
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "40px 6%",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "16px",
    },
    footerText: {
      fontSize: "13px",
      color: "#555",
      fontFamily: "'Trebuchet MS', sans-serif",
    },
    footerTag: {
      fontSize: "11px",
      letterSpacing: "3px",
      textTransform: "uppercase",
      color: "#ff6a00",
      fontFamily: "'Trebuchet MS', sans-serif",
    },
  };

  return (
    <div style={styles.root}>
      <style>{`
        @keyframes shimmer { to { background-position: 200% center; } }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        .service-card:hover { border-color: rgba(255,106,0,0.5) !important; transform: translateY(-4px) !important; background: rgba(255,106,0,0.06) !important; }
        .partner-card:hover { border-color: rgba(255,106,0,0.35) !important; color: #ff6a00 !important; }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 14px 40px rgba(255,106,0,0.45) !important; }
        input:focus, textarea:focus { border-color: rgba(255,106,0,0.6) !important; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0a0a0f; } ::-webkit-scrollbar-thumb { background: #ff6a00; border-radius: 3px; }
      `}</style>

      {/* NAV */}
      <nav style={styles.nav}>
        <div style={styles.logoArea}>
          <img
            src="/mnt/user-data/uploads/Gemini_Generated_Image_ejtspiejtspiejts.png"
            alt="AUDEX Logo"
            style={styles.logoImg}
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <span style={styles.logoText}>AUDEX</span>
        </div>
        <ul style={{ ...styles.navLinks, display: window.innerWidth < 768 ? "none" : "flex" }}>
          {NAV_LINKS.map((l) => (
            <li
              key={l}
              style={styles.navLink(activeNav === l)}
              onClick={() => {
                setActiveNav(l);
                document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {l}
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section id="home" style={styles.hero}>
        <div style={styles.heroBg} />
        <div style={styles.heroGrid} />
        <div style={styles.heroContent}>
          <div style={styles.heroTag}>Lahore · Est. 2005 · 20 Years of Excellence</div>
          <h1 style={styles.heroTitle}>
            Your Vision,
            <span style={styles.heroTitleBold}>Amplified.</span>
          </h1>
          <p style={styles.heroSub}>
            Professional Audio Visual, Live Streaming, and Event Technology Services
            for Conferences, Symposia, Convocations, and Every Event That Matters.
          </p>
          <button
            className="cta-btn"
            style={styles.heroCta}
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Get in Touch
          </button>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "100px 0" }}>
        <div style={styles.section}>
          <AnimSection>
            <p style={styles.sectionLabel}>What We Do</p>
            <div style={styles.divider} />
            <h2 style={styles.sectionTitle}>End-to-End Event<br />Technology Services</h2>
            <p style={styles.sectionSub}>
              Fully equipped with the latest AV facilities to cater to all scientific,
              educational conferences and other events.
            </p>
          </AnimSection>
          <AnimSection>
            <div style={styles.servicesGrid}>
              {SERVICES.map((s, i) => (
                <div
                  key={i}
                  className="service-card"
                  style={{
                    ...styles.serviceCard,
                    animationDelay: `${i * 0.1}s`,
                    transitionDelay: `${i * 0.05}s`,
                  }}
                >
                  <span style={styles.serviceIcon}>{s.icon}</span>
                  <div style={styles.serviceTitle}>{s.title}</div>
                  <div style={styles.serviceDesc}>{s.desc}</div>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={styles.aboutSection}>
        <div style={styles.aboutInner}>
          <AnimSection>
            <p style={styles.sectionLabel}>About AUDEX</p>
            <div style={styles.divider} />
            <h2 style={{ ...styles.sectionTitle, marginBottom: "24px" }}>
              Two Decades of<br />Technical Excellence
            </h2>
            <p style={{ ...styles.sectionSub, marginBottom: "28px" }}>
              Based in Lahore, AUDEX has been a trusted name in professional audio visual
              and event technology for over 20 years. We have provided complete technical
              support for hundreds of events — from intimate seminars to large-scale
              international conferences — to the entire satisfaction of every organizer.
            </p>
            <p style={{ ...styles.sectionSub, marginBottom: "0" }}>
              We are interested to be a part of your upcoming venture and offer our
              expertise for your conference, symposium, or any event of significance.
            </p>
            <div style={styles.statBox}>
              {[
                ["20+", "Years Experience"],
                ["500+", "Events Delivered"],
                ["50+", "Partner Companies"],
                ["100%", "Client Satisfaction"],
              ].map(([num, label]) => (
                <div key={label} style={styles.stat}>
                  <div style={styles.statNum}>{num}</div>
                  <div style={styles.statLabel}>{label}</div>
                </div>
              ))}
            </div>
          </AnimSection>
          <AnimSection>
            <p style={{ ...styles.sectionLabel, marginBottom: "24px" }}>Events We Cover</p>
            <div style={styles.eventsWrap}>
              {EVENTS.map((e) => (
                <span key={e} style={styles.eventTag}>{e}</span>
              ))}
            </div>
            <div
              style={{
                marginTop: "48px",
                background: "rgba(255,106,0,0.06)",
                border: "1px solid rgba(255,106,0,0.2)",
                borderRadius: "8px",
                padding: "28px",
              }}
            >
              <p style={{ fontSize: "15px", lineHeight: 1.9, color: "#bbb", fontFamily: "'Trebuchet MS', sans-serif" }}>
                <span style={{ color: "#ff6a00", fontWeight: "700" }}>"</span>
                We are fully equipped with the latest audio visual facilities to cater the
                needs of all scientific, educational conferences and other events — and
                bring better ideas in Audio Visual field.
                <span style={{ color: "#ff6a00", fontWeight: "700" }}>"</span>
              </p>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* PARTNERS */}
      <section id="partners" style={{ padding: "100px 0" }}>
        <div style={styles.partnersSection}>
          <AnimSection>
            <p style={styles.sectionLabel}>Our Partners</p>
            <div style={styles.divider} />
            <h2 style={{ ...styles.sectionTitle, marginBottom: "12px" }}>
              Trusted by Leading<br />Pharmaceutical Companies
            </h2>
            <p style={{ ...styles.sectionSub, marginBottom: "0" }}>
              We work in collaboration with many renowned and established pharmaceutical
              companies across Pakistan and internationally.
            </p>
          </AnimSection>
          <AnimSection>
            <div style={styles.partnersGrid}>
              {PARTNERS.map((p) => (
                <div key={p} className="partner-card" style={styles.partnerCard}>
                  {p}
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={styles.contactSection}>
        <div style={styles.contactInner}>
          <AnimSection>
            <p style={styles.sectionLabel}>Get In Touch</p>
            <div style={styles.divider} />
            <h2 style={{ ...styles.sectionTitle, marginBottom: "16px" }}>
              Let's Make Your<br />Event Extraordinary
            </h2>
            <p style={{ ...styles.sectionSub, marginBottom: "40px" }}>
              Reach out to discuss your upcoming event and let AUDEX bring its 20+ years
              of expertise to your project.
            </p>
            <div style={styles.infoItem}>
              <div style={styles.infoIcon}>📍</div>
              <div>
                <div style={{ fontSize: "15px", fontWeight: "600", marginBottom: "4px" }}>Location</div>
                <div style={styles.infoText}>91/41 Badr Street, Ghari Shahu,<br />Lahore, Punjab, Pakistan</div>
              </div>
            </div>
            <div style={styles.infoItem}>
              <div style={styles.infoIcon}>📞</div>
              <div>
                <div style={{ fontSize: "15px", fontWeight: "600", marginBottom: "8px" }}>Contact Numbers</div>
                <div style={styles.infoText}>
                  <span style={{ color: "#ddd" }}>Saad Altaf:</span> 0301-1444401<br />
                  <span style={{ color: "#ddd" }}>Saad Altaf:</span> 0314-4274772<br />
                  <span style={{ color: "#ddd" }}>Altaf Ahmed:</span> 0300-4267508
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "14px", marginBottom: "28px", flexWrap: "wrap" }}>
              <a
                href="https://wa.me/923011444401"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex", alignItems: "center", gap: "10px",
                  background: "rgba(37,211,102,0.1)", border: "1px solid rgba(37,211,102,0.35)",
                  borderRadius: "8px", padding: "12px 20px", color: "#25d366",
                  fontSize: "14px", fontFamily: "'Trebuchet MS', sans-serif",
                  textDecoration: "none", fontWeight: "600",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#25d366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Us
              </a>
              <a
                href="https://www.instagram.com/audexxofficial_"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex", alignItems: "center", gap: "10px",
                  background: "rgba(225,48,108,0.1)", border: "1px solid rgba(225,48,108,0.35)",
                  borderRadius: "8px", padding: "12px 20px", color: "#e1306c",
                  fontSize: "14px", fontFamily: "'Trebuchet MS', sans-serif",
                  textDecoration: "none", fontWeight: "600",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#e1306c">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                @audexxofficial_
              </a>
            </div>
            <div style={styles.infoItem}>
              <div style={styles.infoIcon}>🏆</div>
              <div>
                <div style={{ fontSize: "15px", fontWeight: "600", marginBottom: "4px" }}>Our Promise</div>
                <div style={styles.infoText}>Events, Excellence, Impact</div>
              </div>
            </div>
          </AnimSection>
          <AnimSection>
            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,106,0,0.15)",
                borderRadius: "10px",
                padding: "40px",
              }}
            >
              {sent ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "60px 20px",
                    color: "#ff6a00",
                    fontSize: "18px",
                  }}
                >
                  ✅ Message sent! We'll get back to you shortly.
                </div>
              ) : (
                <>
                  <h3 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "28px" }}>
                    Send Us a Message
                  </h3>
                  <input
                    type="text"
                    placeholder="Your Name"
                    style={styles.inputStyle}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    style={styles.inputStyle}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <textarea
                    placeholder="Tell us about your event..."
                    style={styles.textareaStyle}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                  <button style={styles.submitBtn} onClick={handleSubmit}>
                    Send Message →
                  </button>
                </>
              )}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerText}>© 2025 AUDEX. All Rights Reserved. Lahore, Pakistan.</div>
        <div style={styles.footerTag}>Events · Excellence · Impact</div>
      </footer>
    </div>
  );
}
