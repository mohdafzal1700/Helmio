import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const CONTACT_METHODS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.38 1.18 2 2 0 012.35 0h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 14.92v2z"/>
      </svg>
    ),
    label: "Call Us", value: "+91 98765 43210", sub: "Mon–Sat, 9am–7pm",
    href: "tel:+919876543210", accent: "#6ee7a0",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
      </svg>
    ),
    label: "WhatsApp", value: "Chat with us", sub: "Quick replies guaranteed",
    href: "https://wa.me/919876543210", accent: "#6ee7a0",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
    label: "Instagram", value: "@helmio.in", sub: "DMs open always",
    href: "https://instagram.com/helmio.in", accent: "#f4a623",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Location", value: "Thiruvananthapuram", sub: "Kerala, India",
    href: "https://maps.google.com", accent: "#6ee7a0",
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const cardsRef = useRef([]);
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: "", phone: "", helmet: "full-face", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hi Helmio! 👋\nName: ${form.name}\nPhone: ${form.phone}\nHelmet Type: ${form.helmet}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/919876543210?text=${text}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headRef.current, { opacity: 0, y: -20 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: headRef.current, start: "top 90%" },
      });
      gsap.fromTo(cardsRef.current, { opacity: 0, y: 30, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: cardsRef.current[0], start: "top 88%" },
      });
      gsap.fromTo(formRef.current, { opacity: 0, x: 30 }, {
        opacity: 1, x: 0, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: formRef.current, start: "top 88%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="ct-s" ref={sectionRef} id="contact">
      <div className="ct-bg" aria-hidden="true">
        <div className="ct-d ct-d1" /><div className="ct-d ct-d2" /><div className="ct-d ct-d3" />
        <div className="ct-g ct-gl" /><div className="ct-g ct-gr" />
      </div>

      {/* Header */}
      <div className="ct-head" ref={headRef}>
        <div className="ct-head-left">
          <span className="ct-eyebrow">We're Just a Message Away</span>
          <h2 className="ct-big-title">
            <span className="ct-t-dim">GET IN</span>
            <span className="ct-t-white"> TOUCH</span>
          </h2>
        </div>
        <p className="ct-head-sub">Book a cleaning, ask a question, or just say hi. We respond fast.</p>
      </div>

      {/* Body */}
      <div className="ct-body">
        {/* Left */}
        <div className="ct-left">
          <div className="ct-cards">
            {CONTACT_METHODS.map((m, i) => (
              <a
                key={m.label}
                href={m.href}
                target={m.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="ct-card"
                ref={(el) => (cardsRef.current[i] = el)}
                style={{ "--accent": m.accent }}
              >
                <div className="ct-icon">{m.icon}</div>
                <div className="ct-card-body">
                  <span className="ct-card-label">{m.label}</span>
                  <span className="ct-card-value">{m.value}</span>
                  <span className="ct-card-sub">{m.sub}</span>
                </div>
                <span className="ct-arrow">→</span>
              </a>
            ))}
          </div>

          <div className="ct-hours">
            <div className="ct-hours-head">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6ee7a0" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>Working Hours</span>
            </div>
            <div className="ct-hours-row">
              <span>Monday – Saturday</span>
              <span className="ct-hours-time">9:00 AM – 7:00 PM</span>
            </div>
            <div className="ct-hours-row">
              <span>Sunday</span>
              <span className="ct-hours-time ct-hours-closed">By Appointment</span>
            </div>
          </div>
        </div>

        {/* Right — white card form */}
        <div className="ct-form-wrap" ref={formRef}>
          <div className="ct-form-header">
            <span className="ct-form-chip">QUICK BOOKING</span>
            <h3 className="ct-form-title">Book via WhatsApp</h3>
            <p className="ct-form-sub">Fill in your details and we'll open WhatsApp instantly</p>
          </div>
          <form className="ct-form" onSubmit={handleSubmit}>
            <div className="ct-fields-row">
              <div className="ct-field">
                <label>Your Name</label>
                <input type="text" name="name" placeholder="Enter your name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="ct-field">
                <label>Phone Number</label>
                <input type="tel" name="phone" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} required />
              </div>
            </div>
            <div className="ct-field">
              <label>Helmet Type</label>
              <select name="helmet" value={form.helmet} onChange={handleChange}>
                <option value="full-face">Full Face</option>
                <option value="half-face">Half Face</option>
                <option value="modular">Modular / Flip-up</option>
                <option value="open-face">Open Face</option>
                <option value="off-road">Off Road / Motocross</option>
              </select>
            </div>
            <div className="ct-field">
              <label>Message (optional)</label>
              <textarea name="message" rows={2} placeholder="Special stains, visor issue, etc." value={form.message} onChange={handleChange} />
            </div>
            <button type="submit" className={`ct-submit ${sent ? "ct-sent" : ""}`}>
              {sent ? (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Opening WhatsApp…
                </>
              ) : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
                  </svg>
                  Send via WhatsApp
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="ct-footer">
        <span className="ct-footer-brand">HELMIO</span>
        <span className="ct-footer-copy">© 2025 Helmio. All rights reserved.</span>
        <div className="ct-footer-links">
          <a href="https://instagram.com/helmio.in" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </div>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Outfit:wght@400;500;600&display=swap");

        .ct-s {
          position: relative;
          height: 100vh;
          min-height: 600px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          font-family: 'Outfit', sans-serif;
          background: radial-gradient(ellipse at 20% 60%, #0a5c35 0%, transparent 50%),
            radial-gradient(ellipse at 85% 20%, #0a5c35 0%, transparent 40%),
            linear-gradient(135deg, #011a0f 0%, #022818 20%, #053d25 45%, #032f1c 65%, #01180d 100%);
        }

        .ct-bg { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
        .ct-d { position: absolute; top: -10%; height: 130%; transform: skewX(-20deg); }
        .ct-d1 { left: 12%; width: 200px; background: rgba(255,255,255,0.018); }
        .ct-d2 { left: 42%; width: 140px; background: rgba(0,0,0,0.12); }
        .ct-d3 { right: 10%; width: 170px; background: rgba(255,255,255,0.018); }
        .ct-g { position: absolute; border-radius: 50%; filter: blur(120px); }
        .ct-gl { width: 500px; height: 500px; background: rgba(0,200,100,0.06); left: -5%; top: 30%; }
        .ct-gr { width: 400px; height: 400px; background: rgba(0,180,90,0.05); right: -5%; top: 0; }

        /* Header */
        .ct-head {
          position: relative; z-index: 2;
          display: flex; align-items: flex-end; justify-content: space-between;
          gap: 1rem; padding: 2.8rem 5rem 2rem; opacity: 0; flex-shrink: 0;
        }
        .ct-eyebrow { display: block; font-size: 0.6rem; font-weight: 600; letter-spacing: 0.28em; color: rgba(214,232,192,0.32); text-transform: uppercase; margin-bottom: 0.4rem; }
        .ct-big-title { margin: 0; font-family: 'Rajdhani', sans-serif; font-size: clamp(2.6rem, 4.5vw, 5.5rem); line-height: 0.88; letter-spacing: 0.01em; }
        .ct-t-dim { color: rgba(214,232,192,0.17); }
        .ct-t-white { color: #fff; }
        .ct-head-sub { max-width: 210px; font-size: 0.8rem; color: rgba(255,255,255,0.35); line-height: 1.65; margin: 0; text-align: right; padding-bottom: 0.25rem; }

        /* Body — fills remaining space */
        .ct-body {
          position: relative; z-index: 2;
          display: grid; grid-template-columns: 1fr 1.1fr;
          gap: 2rem; padding: 0 5rem; align-items: start;
          flex: 1; min-height: 0;
        }

        /* Contact cards */
        .ct-cards { display: flex; flex-direction: column; gap: 0.7rem; margin-bottom: 1.2rem; }
        .ct-card {
          display: flex; align-items: center; gap: 1rem;
          padding: 0.85rem 1.2rem; border-radius: 13px;
          border: 1px solid rgba(255,255,255,0.07);
          background: rgba(255,255,255,0.03); backdrop-filter: blur(10px);
          text-decoration: none; transition: all 0.25s; opacity: 0;
        }
        .ct-card:hover { border-color: var(--accent, #6ee7a0); background: rgba(255,255,255,0.05); transform: translateX(4px); }
        .ct-icon {
          width: 40px; height: 40px; border-radius: 10px;
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
          display: flex; align-items: center; justify-content: center;
          color: var(--accent, #6ee7a0); flex-shrink: 0;
        }
        .ct-card-body { flex: 1; display: flex; flex-direction: column; gap: 0.07rem; }
        .ct-card-label { font-size: 0.57rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(214,232,192,0.3); }
        .ct-card-value { font-size: 0.92rem; font-weight: 600; color: #fff; }
        .ct-card-sub { font-size: 0.7rem; color: rgba(255,255,255,0.32); }
        .ct-arrow { color: rgba(255,255,255,0.2); font-size: 0.88rem; transition: color 0.2s, transform 0.2s; }
        .ct-card:hover .ct-arrow { color: var(--accent, #6ee7a0); transform: translateX(3px); }

        /* Hours */
        .ct-hours { padding: 1rem 1.2rem; border-radius: 13px; border: 1px solid rgba(255,255,255,0.06); background: rgba(255,255,255,0.025); }
        .ct-hours-head { display: flex; align-items: center; gap: 0.45rem; font-size: 0.65rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #6ee7a0; margin-bottom: 0.75rem; }
        .ct-hours-row { display: flex; justify-content: space-between; align-items: center; padding: 0.38rem 0; border-bottom: 1px solid rgba(255,255,255,0.04); font-size: 0.8rem; color: rgba(255,255,255,0.5); }
        .ct-hours-row:last-child { border-bottom: none; }
        .ct-hours-time { color: rgba(255,255,255,0.8); font-weight: 500; }
        .ct-hours-closed { color: rgba(244,166,35,0.7); }

        /* White form card */
        .ct-form-wrap {
          border-radius: 22px;
          background: #ffffff;
          box-shadow: 0 28px 70px rgba(0,0,0,0.35), 0 2px 0 rgba(255,255,255,0.6) inset;
          padding: 2rem 2.3rem 2.2rem;
          opacity: 0;
        }
        .ct-form-header { margin-bottom: 1.3rem; }
        .ct-form-chip { font-size: 0.48rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #1a6640; border: 1px solid #1a6640; padding: 0.1rem 0.52rem; border-radius: 100px; opacity: 0.85; }
        .ct-form-title { font-family: 'Rajdhani', sans-serif; font-size: 1.85rem; color: #0d3d22; margin: 0.5rem 0 0.25rem; line-height: 1; }
        .ct-form-sub { font-size: 0.78rem; color: rgba(0,0,0,0.4); margin: 0; }

        .ct-form { display: flex; flex-direction: column; gap: 0.85rem; }

        /* Two fields side by side */
        .ct-fields-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.85rem; }

        .ct-field { display: flex; flex-direction: column; gap: 0.28rem; }
        .ct-field label { font-size: 0.67rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(13,61,34,0.55); }
        .ct-field input, .ct-field select, .ct-field textarea {
          background: #f5f8f6; border: 1.5px solid #d4e6da; border-radius: 11px;
          padding: 0.72rem 0.95rem; color: #0d3d22;
          font-family: 'Outfit', sans-serif; font-size: 0.87rem; outline: none;
          transition: border-color 0.2s, box-shadow 0.2s; resize: vertical;
          -webkit-appearance: none; appearance: none;
        }
        .ct-field input::placeholder, .ct-field textarea::placeholder { color: rgba(0,0,0,0.28); }
        .ct-field input:focus, .ct-field select:focus, .ct-field textarea:focus {
          border-color: #1a9954; box-shadow: 0 0 0 3px rgba(26,153,84,0.12); background: #fff;
        }
        .ct-field select {
          cursor: pointer; background-color: #f5f8f6;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(0,60,20,0.4)' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: right 0.9rem center; padding-right: 2.3rem;
        }
        .ct-field select option { background: #fff; color: #0d3d22; }

        .ct-submit {
          display: flex; align-items: center; justify-content: center; gap: 0.58rem;
          padding: 0.95rem 1.7rem; border-radius: 13px; border: none;
          background: linear-gradient(135deg, #1a9954 0%, #0d6e3a 100%);
          color: #fff; font-family: 'Outfit', sans-serif; font-size: 0.9rem; font-weight: 700;
          cursor: pointer; transition: all 0.25s; margin-top: 0.25rem;
          box-shadow: 0 6px 22px rgba(13,110,58,0.35);
        }
        .ct-submit:hover { background: linear-gradient(135deg, #20b562 0%, #0f7d42 100%); transform: translateY(-2px); box-shadow: 0 10px 30px rgba(13,110,58,0.45); }
        .ct-submit.ct-sent { background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); }

        /* Footer */
        .ct-footer {
          position: relative; z-index: 2;
          padding: 1.1rem 5rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap;
          flex-shrink: 0;
        }
        .ct-footer-brand { font-family: 'Rajdhani', sans-serif; font-size: 1.25rem; color: rgba(214,232,192,0.25); letter-spacing: 0.08em; }
        .ct-footer-copy { font-size: 0.7rem; color: rgba(255,255,255,0.2); }
        .ct-footer-links { display: flex; gap: 1.3rem; }
        .ct-footer-links a { font-size: 0.72rem; color: rgba(214,232,192,0.35); text-decoration: none; transition: color 0.2s; }
        .ct-footer-links a:hover { color: #6ee7a0; }

        @media(max-width: 960px) {
          .ct-s { height: auto; min-height: 100vh; }
          .ct-head { padding: 1.5rem 1.5rem 1rem; flex-direction: column; align-items: flex-start; }
          .ct-head-sub { text-align: left; max-width: 100%; }
          .ct-body { grid-template-columns: 1fr; padding: 0 1.5rem 2rem; gap: 1.5rem; }
          .ct-footer { padding: 1rem 1.5rem; flex-direction: column; align-items: flex-start; gap: 0.4rem; }
          .ct-fields-row { grid-template-columns: 1fr; }
        }
        @media(max-width: 640px) {
          .ct-form-wrap { padding: 1.2rem 1.1rem 1.4rem; }
          .ct-big-title { font-size: clamp(1.8rem, 8vw, 2.8rem); }
        }
      `}</style>
    </section>
  );
}