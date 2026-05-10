import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    id: "01", tier: "NORMAL", tierSub: "CLEANING", price: "₹99",
    label: "STANDARD CARE", tagline: "Quick turnaround. Spotless results.",
    image: "/normal.jpeg", accentColor: "#6ee7a0", imagePosition: "left",
    features: [
      "Advanced Machine Cleaning Process",
      "Physical cleaning with premium liquid solution",
      "Soft wipes for surface and visor",
      "Removes dust, stains & odor",
      "Ready in just a few minutes",
    ],
  },
  {
    id: "02", tier: "PREMIUM", tierSub: "CLEANING", price: "₹149",
    label: "DEEP SANITIZATION", tagline: "Steam-powered. Bacteria-free. Brand new feel.",
    image: "/prem.png", accentColor: "#f4a623", badge: "BEST VALUE", imagePosition: "right",
    features: [
      "Advanced machine cleaning process",
      "Steam, fog & foam wash for total sanitization",
      "Eliminates bacteria, sweat & odor",
      "Gives a brand-new look and feel",
    ],
  },
];

/* ── Mobile card ── */
function MobileCard({ s, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    // Set initial state immediately so card isn't invisible if trigger never fires
    gsap.set(el, { opacity: 0, y: 50 });

    const anim = gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      delay: index * 0.1,
      ease: "power3.out",
      paused: true,
    });

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => anim.play(),
    });

    // Fallback: if card is already in viewport on mount, play immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      anim.play();
    }

    return () => {
      st.kill();
      anim.kill();
    };
  }, [index]);

  return (
    <div ref={cardRef} className="mob-card" style={{ "--accent": s.accentColor }}>
      <div className="mob-card-img-wrap">
        <img src={s.image} alt={s.tier} className="mob-card-img" />
        <div className="mob-card-img-overlay" />
      </div>
      <div className="mob-card-body">
        <div className="mob-card-meta">
          <span className="mob-chip">{s.label}</span>
          {s.badge && <span className="mob-badge">{s.badge}</span>}
        </div>
        <div className="mob-card-title-row">
          <div className="mob-title-block">
            <span className="mob-tier">{s.tier}</span>
            <span className="mob-tiersub">{s.tierSub}</span>
          </div>
          <div className="mob-price-block">
            <span className="mob-price">{s.price}</span>
            <span className="mob-per">/ helmet</span>
          </div>
        </div>
        <p className="mob-tagline">{s.tagline}</p>
        <ul className="mob-list">
          {s.features.map((f) => (
            <li key={f}>
              <span className="mob-arrow" style={{ color: s.accentColor }}>→</span>
              {f}
            </li>
          ))}
        </ul>
        <button className="mob-btn">Book This Plan →</button>
      </div>
      <div className="mob-progress-bar">
        <div className="mob-progress-fill" style={{ background: s.accentColor }} />
      </div>
    </div>
  );
}

/* ── Desktop panel ── */
function PanelCard({ s, panelRef }) {
  const imgLeft = s.imagePosition === "left";
  return (
    <div ref={panelRef} className="panel" style={{ "--accent": s.accentColor }}>
      <img src={s.image} alt={s.tier} className="panel-bg" />
      <div className={`panel-overlay ${imgLeft ? "ov-right" : "ov-left"}`} />
      <div className="panel-grain" />
      <div className="panel-index">{s.id}</div>
      <div className={`panel-content ${imgLeft ? "pc-right" : "pc-left"}`}>
        <div className="pc-meta">
          <span className="pc-chip">{s.label}</span>
          {s.badge && <span className="pc-badge">{s.badge}</span>}
        </div>
        <div className="pc-title-block">
          <span className="pc-tier">{s.tier}</span>
          <span className="pc-sub">{s.tierSub}</span>
        </div>
        <p className="pc-tagline">{s.tagline}</p>
        <div className="pc-price-row">
          <span className="pc-price">{s.price}</span>
          <span className="pc-per">/ helmet</span>
        </div>
        <ul className="pc-list">
          {s.features.map((f) => (
            <li key={f}>
              <span className="pc-arrow">→</span>
              {f}
            </li>
          ))}
        </ul>
        <button className="pc-btn">Book This Plan →</button>
      </div>
      <div className="panel-progress">
        <div className="pp-fill" />
      </div>
    </div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const panel1Ref = useRef(null);
  const panel2Ref = useRef(null);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* After isMobile settles, refresh ScrollTrigger so mobile cards recalculate positions */
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => clearTimeout(id);
  }, [isMobile]);

  /* Desktop GSAP */
  useEffect(() => {
    if (isMobile) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(headRef.current, { opacity: 0, y: -24 }, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.15,
      });

      const lines1 = panel1Ref.current.querySelectorAll(
        ".pc-meta,.pc-title-block,.pc-tagline,.pc-price-row,.pc-list li,.pc-btn"
      );
      gsap.set(lines1, { opacity: 0, x: 40 });
      gsap.to(lines1, { opacity: 1, x: 0, duration: 0.55, stagger: 0.07, ease: "power2.out", delay: 0.4 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight}`,
        pin: true, pinSpacing: true, anticipatePin: 1,
      });

      gsap.set(panel2Ref.current, { yPercent: 100 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight}`,
          scrub: 0.5,
        },
      });
      tl.to(panel2Ref.current, { yPercent: 0, ease: "none" }, 0);
      tl.to(panel1Ref.current, { scale: 0.95, opacity: 0.28, ease: "none" }, 0);

      const lines2 = panel2Ref.current.querySelectorAll(
        ".pc-meta,.pc-title-block,.pc-tagline,.pc-price-row,.pc-list li,.pc-btn"
      );
      gsap.set(lines2, { opacity: 0, x: -40 });
      let p2played = false;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight}`,
        onUpdate: (self) => {
          if (!p2played && self.progress >= 0.55) {
            p2played = true;
            gsap.to(lines2, { opacity: 1, x: 0, duration: 0.5, stagger: 0.07, ease: "power2.out" });
          }
          if (p2played && self.progress < 0.2) {
            p2played = false;
            gsap.set(lines2, { opacity: 0, x: -40 });
          }
        },
      });

      const bg1 = panel1Ref.current.querySelector(".panel-bg");
      gsap.fromTo(bg1, { yPercent: 0 }, {
        yPercent: 14, ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current, start: "top top",
          end: () => `+=${window.innerHeight * 0.6}`, scrub: true,
        },
      });

      const bg2 = panel2Ref.current.querySelector(".panel-bg");
      gsap.fromTo(bg2, { yPercent: 0 }, {
        yPercent: 14, ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current, start: "55% top",
          end: () => `+=${window.innerHeight}`, scrub: true,
        },
      });

      const fill1 = panel1Ref.current.querySelector(".pp-fill");
      gsap.fromTo(fill1, { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current, start: "top top",
          end: () => `+=${window.innerHeight * 0.5}`, scrub: true,
        },
      });

      const fill2 = panel2Ref.current.querySelector(".pp-fill");
      gsap.fromTo(fill2, { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current, start: "50% top",
          end: () => `+=${window.innerHeight}`, scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [isMobile]);

  /* Mobile header animation */
  useEffect(() => {
    if (!isMobile) return;
    const ctx = gsap.context(() => {
      gsap.set(headRef.current, { opacity: 0, y: -20 });
      const st = ScrollTrigger.create({
        trigger: headRef.current,
        start: "top 95%",
        once: true,
        onEnter: () => gsap.to(headRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }),
      });
      // Fallback if already in viewport
      const rect = headRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        gsap.to(headRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" });
      }
      return () => st.kill();
    }, sectionRef);
    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section className={`sv-s${isMobile ? " sv-s-mobile" : ""}`} id="services" ref={sectionRef}>
      <div className="sv-bg" aria-hidden="true">
        <div className="sv-d sv-d1" /><div className="sv-d sv-d2" /><div className="sv-d sv-d3" />
        <div className="sv-g sv-gl" /><div className="sv-g sv-gr" />
      </div>

      <div className="sv-head" ref={headRef}>
        <div className="sv-head-left">
          <h2 className="sv-big-title">
            <span className="sv-t-dim">OUR SERVICES</span>
          </h2>
        </div>
      </div>

      {isMobile ? (
        <div className="sv-mobile-cards">
          {SERVICES.map((s, i) => (
            <MobileCard key={s.id} s={s} index={i} />
          ))}
        </div>
      ) : (
        <div className="sv-panel-area">
          <div className="sv-panel-stack">
            <PanelCard s={SERVICES[0]} panelRef={panel1Ref} />
            <PanelCard s={SERVICES[1]} panelRef={panel2Ref} />
          </div>
          <div className="sv-scroll-hint">
            <span>scroll</span>
            <div className="sh-line" />
          </div>
        </div>
      )}

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Outfit:wght@400;500;600&display=swap");
        *{box-sizing:border-box;}

        .sv-s {
          position:relative;height:100vh;height:100dvh;display:flex;flex-direction:column;
          font-family:'Outfit',sans-serif;
          background:radial-gradient(ellipse at 30% 50%,#0a5c35 0%,transparent 50%),
            radial-gradient(ellipse at 80% 20%,#0a5c35 0%,transparent 40%),
            linear-gradient(135deg,#011a0f 0%,#022818 20%,#053d25 45%,#032f1c 65%,#01180d 100%);
          overflow:hidden;
        }
        .sv-s-mobile { height:auto;min-height:100vh;overflow:visible;padding-bottom:3rem; }

        .sv-bg{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;}
        .sv-d{position:absolute;top:-10%;height:130%;transform:skewX(-20deg);}
        .sv-d1{left:18%;width:220px;background:rgba(255,255,255,0.02);}
        .sv-d2{left:48%;width:150px;background:rgba(0,0,0,0.14);}
        .sv-d3{right:8%;width:180px;background:rgba(255,255,255,0.02);}
        .sv-g{position:absolute;border-radius:50%;filter:blur(120px);}
        .sv-gl{width:450px;height:450px;background:rgba(0,200,100,0.07);left:-5%;top:25%;}
        .sv-gr{width:550px;height:550px;background:rgba(0,180,90,0.06);right:-10%;top:-10%;}

        .sv-head{
          position:relative;z-index:2;flex-shrink:0;
          display:flex;align-items:flex-end;justify-content:space-between;
          gap:2rem;padding:2.4rem 5rem 1.6rem;opacity:0;
        }
        .sv-s-mobile .sv-head{padding:2rem 1.2rem 1.2rem;}
        .sv-big-title{margin:0;font-family:'Rajdhani',sans-serif;font-size:clamp(2rem,5vw,6.5rem);line-height:0.9;letter-spacing:0.01em;}
        .sv-t-dim{color:rgba(214,232,192,0.17);}

        /* Desktop panel area */
        .sv-panel-area{position:relative;z-index:2;flex:1;min-height:0;padding:0 5rem 1.6rem;box-sizing:border-box;overflow:hidden;}
        .sv-panel-stack{position:relative;width:100%;height:100%;}
        .panel{position:absolute;inset:0;border-radius:20px;overflow:hidden;border:1px solid rgba(255,255,255,0.07);will-change:transform,opacity;transform-origin:center top;}
        .panel-bg{position:absolute;left:0;right:0;top:-8%;width:100%;height:116%;object-fit:cover;object-position:center;will-change:transform;}
        .panel-grain{position:absolute;inset:0;z-index:1;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");background-size:200px;opacity:0.35;mix-blend-mode:overlay;}
        .panel-overlay{position:absolute;inset:0;pointer-events:none;z-index:1;}
        .ov-right{background:linear-gradient(to left,rgba(1,8,4,0.97) 0%,rgba(1,15,8,0.93) 28%,rgba(1,18,10,0.65) 52%,rgba(1,18,10,0.12) 72%,transparent 100%);}
        .ov-left{background:linear-gradient(to right,rgba(1,8,4,0.97) 0%,rgba(1,15,8,0.93) 28%,rgba(1,18,10,0.65) 52%,rgba(1,18,10,0.12) 72%,transparent 100%);}
        .panel-index{position:absolute;z-index:2;bottom:-0.1em;right:2rem;font-family:'Rajdhani',sans-serif;font-size:clamp(7rem,16vw,16rem);line-height:1;font-weight:700;color:rgba(255,255,255,0.03);pointer-events:none;user-select:none;letter-spacing:-0.04em;}
        .panel-content{position:absolute;z-index:3;top:0;bottom:0;width:48%;display:flex;flex-direction:column;justify-content:center;padding:2.5rem 3.5rem;}
        .pc-right{right:0;} .pc-left{left:0;}
        .pc-meta{display:flex;align-items:center;gap:0.6rem;margin-bottom:0.7rem;flex-wrap:wrap;}
        .pc-chip{font-size:0.49rem;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:var(--accent);border:1px solid var(--accent);padding:0.1rem 0.55rem;border-radius:100px;opacity:0.85;}
        .pc-badge{font-size:0.49rem;font-weight:800;letter-spacing:0.16em;background:var(--accent);color:#011a0f;padding:0.11rem 0.52rem;border-radius:4px;}
        .pc-title-block{line-height:0.88;margin-bottom:0.45rem;}
        .pc-tier{font-family:'Rajdhani',sans-serif;font-size:clamp(2.8rem,4.5vw,5.5rem);color:#fff;letter-spacing:0.02em;display:block;}
        .pc-sub{font-family:'Rajdhani',sans-serif;font-size:clamp(0.9rem,1.3vw,1.4rem);color:rgba(214,232,192,0.24);letter-spacing:0.08em;display:block;}
        .pc-tagline{font-size:0.83rem;color:rgba(255,255,255,0.45);margin:0 0 0.8rem;line-height:1.6;}
        .pc-price-row{display:flex;align-items:baseline;gap:0.4rem;margin-bottom:0.9rem;padding-bottom:0.9rem;border-bottom:1px solid rgba(255,255,255,0.08);}
        .pc-price{font-family:'Rajdhani',sans-serif;font-size:2.8rem;color:var(--accent);line-height:1;}
        .pc-per{font-size:0.64rem;color:rgba(255,255,255,0.27);letter-spacing:0.1em;text-transform:uppercase;}
        .pc-list{list-style:none;margin:0 0 1.1rem;padding:0;display:flex;flex-direction:column;gap:0.28rem;}
        .pc-list li{display:flex;align-items:flex-start;gap:0.48rem;font-size:0.8rem;color:rgba(255,255,255,0.6);line-height:1.45;}
        .pc-arrow{color:var(--accent);font-size:0.66rem;flex-shrink:0;margin-top:0.17rem;}
        .pc-btn{display:inline-flex;align-items:center;gap:0.5rem;padding:0.72rem 1.4rem;border-radius:14px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.08);backdrop-filter:blur(10px);color:#fff;font-family:'Outfit',sans-serif;font-size:0.8rem;font-weight:700;cursor:pointer;transition:all 0.25s;width:fit-content;}
        .pc-btn:hover{background:rgba(255,255,255,0.15);transform:translateY(-2px);border-color:var(--accent);}
        .panel-progress{position:absolute;bottom:0;left:0;right:0;z-index:10;height:3px;background:rgba(255,255,255,0.06);}
        .pp-fill{position:absolute;inset:0;background:var(--accent);transform-origin:left center;transform:scaleX(0);box-shadow:0 0 12px var(--accent);}

        .sv-scroll-hint{position:absolute;right:0;bottom:2rem;z-index:20;display:flex;flex-direction:column;align-items:center;gap:0.5rem;color:rgba(255,255,255,0.2);font-size:0.52rem;letter-spacing:0.22em;text-transform:uppercase;animation:sh-pulse 2.5s ease-in-out infinite;}
        .sh-line{width:1px;height:36px;background:linear-gradient(to bottom,rgba(255,255,255,0.25),transparent);}
        @keyframes sh-pulse{0%,100%{opacity:0.4;transform:translateY(0);}50%{opacity:0.9;transform:translateY(4px);}}

        /* ── Mobile cards ── */
        .sv-mobile-cards{position:relative;z-index:2;display:flex;flex-direction:column;gap:1.5rem;padding:0 1rem 1rem;}

        /* Cards start visible — GSAP sets opacity:0 via JS before animating in */
        .mob-card{
          position:relative;border-radius:20px;overflow:hidden;
          border:1px solid rgba(255,255,255,0.08);
          background:rgba(1,18,10,0.6);backdrop-filter:blur(12px);
        }
        .mob-card-img-wrap{position:relative;width:100%;height:200px;overflow:hidden;}
        .mob-card-img{width:100%;height:100%;object-fit:cover;object-position:center;display:block;}
        .mob-card-img-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,rgba(1,18,10,0.85) 80%,rgba(1,18,10,1) 100%);}
        .mob-card-body{padding:1.2rem 1.4rem 1.5rem;display:flex;flex-direction:column;gap:0.7rem;}
        .mob-card-meta{display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;}
        .mob-chip{font-size:0.52rem;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:var(--accent);border:1px solid var(--accent);padding:0.12rem 0.55rem;border-radius:100px;opacity:0.9;}
        .mob-badge{font-size:0.52rem;font-weight:800;letter-spacing:0.14em;background:var(--accent);color:#011a0f;padding:0.12rem 0.5rem;border-radius:4px;}
        .mob-card-title-row{display:flex;align-items:flex-end;justify-content:space-between;gap:1rem;}
        .mob-title-block{line-height:0.9;}
        .mob-tier{font-family:'Rajdhani',sans-serif;font-size:clamp(2rem,8vw,3rem);color:#fff;letter-spacing:0.02em;display:block;}
        .mob-tiersub{font-family:'Rajdhani',sans-serif;font-size:0.75rem;color:rgba(214,232,192,0.28);letter-spacing:0.1em;display:block;}
        .mob-price-block{display:flex;align-items:baseline;gap:0.25rem;flex-shrink:0;}
        .mob-price{font-family:'Rajdhani',sans-serif;font-size:clamp(1.8rem,7vw,2.4rem);color:var(--accent);line-height:1;}
        .mob-per{font-size:0.6rem;color:rgba(255,255,255,0.28);letter-spacing:0.1em;text-transform:uppercase;}
        .mob-tagline{font-size:0.8rem;color:rgba(255,255,255,0.42);margin:0;line-height:1.55;}
        .mob-list{list-style:none;margin:0;padding:0;border-top:1px solid rgba(255,255,255,0.07);padding-top:0.7rem;display:flex;flex-direction:column;gap:0.32rem;}
        .mob-list li{display:flex;align-items:flex-start;gap:0.4rem;font-size:0.8rem;color:rgba(255,255,255,0.58);line-height:1.4;}
        .mob-arrow{font-size:0.65rem;flex-shrink:0;margin-top:0.18rem;}
        .mob-btn{display:flex;align-items:center;justify-content:center;gap:0.4rem;width:100%;padding:0.85rem 1.2rem;border-radius:14px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.07);backdrop-filter:blur(10px);color:#fff;font-family:'Outfit',sans-serif;font-size:0.88rem;font-weight:700;cursor:pointer;transition:all 0.25s;margin-top:0.3rem;}
        .mob-btn:hover{background:rgba(255,255,255,0.14);border-color:var(--accent);}
        .mob-progress-bar{height:3px;background:rgba(255,255,255,0.05);position:relative;}
        .mob-progress-fill{position:absolute;inset:0;border-radius:0 0 20px 20px;box-shadow:0 0 10px currentColor;}

        @media(min-width:768px) and (max-width:1024px){
          .sv-s:not(.sv-s-mobile){height:100vh;}
          .sv-head{padding:1.8rem 2.5rem 1.2rem;}
          .sv-panel-area{padding:0 2rem 1.2rem;}
          .panel-content{width:55%;padding:2rem 2.5rem;}
        }
        @media(max-width:400px){
          .sv-mobile-cards{padding:0 0.7rem 1rem;gap:1.2rem;}
          .mob-card-img-wrap{height:160px;}
          .mob-card-body{padding:1rem 1.1rem 1.2rem;gap:0.55rem;}
          .mob-tier{font-size:clamp(1.7rem,9vw,2.5rem);}
          .mob-price{font-size:clamp(1.5rem,8vw,2rem);}
          .mob-list li{font-size:0.75rem;}
          .mob-btn{font-size:0.82rem;padding:0.75rem 1rem;}
          .sv-big-title{font-size:clamp(1.8rem,8vw,3rem);}
        }
        @media(max-height:500px) and (max-width:900px){
          .mob-card-img-wrap{height:130px;}
          .mob-card-body{padding:0.8rem 1.1rem 1rem;gap:0.45rem;}
          .sv-s-mobile{padding-bottom:1.5rem;}
        }
        @media(hover:none){
          .mob-btn:hover{background:rgba(255,255,255,0.07);border-color:rgba(255,255,255,0.12);}
          .pc-btn:hover{transform:none;}
        }
      `}</style>
    </section>
  );
}