import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const cR = useRef(null);
  const overlayR = useRef(null);
  const olLettersR = useRef([]);
  const olTaglineR = useRef(null);
  const nlR = useRef(null);
  const bbR = useRef(null);
  const ttR = useRef(null);
  const tbR = useRef(null);
  const dR = useRef(null);
  const sR = useRef(null);
  const btR = useRef(null);
  const fR = useRef(null);
  const hR = useRef(null);
  const logoR = useRef(null);
  const menuToggleR = useRef(null);
  const mobileMenuR = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(overlayR.current, { yPercent: 0 });
      gsap.set(olLettersR.current, { opacity: 0, y: 40 });
      gsap.set(olTaglineR.current, { opacity: 0, y: 12 });
      gsap.set(logoR.current, { opacity: 0 });
      gsap.set([nlR.current, bbR.current], { opacity: 0, y: -16 });
      gsap.set(
        [
          ttR.current,
          tbR.current,
          dR.current,
          sR.current,
          btR.current,
          fR.current,
        ],
        { opacity: 0, y: 20 }
      );
      gsap.set(hR.current, { opacity: 0, scale: 0.86, y: 35 });
      if (menuToggleR.current) gsap.set(menuToggleR.current, { opacity: 0 });

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(olLettersR.current, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: { each: 0.09, from: "start" },
          ease: "power3.out",
        })
        .to(olTaglineR.current, { opacity: 1, y: 0, duration: 0.45 }, "-=0.1")
        .to({}, { duration: 0.75 })
        .to(olTaglineR.current, { opacity: 0, y: -10, duration: 0.28 })
        .to(
          olLettersR.current,
          {
            opacity: 0,
            y: -35,
            duration: 0.38,
            stagger: { each: 0.05, from: "end" },
            ease: "power3.in",
          },
          "-=0.15"
        )
        .to(overlayR.current, {
          yPercent: -100,
          duration: 0.95,
          ease: "power4.inOut",
        })
        .to(logoR.current, { opacity: 1, duration: 0.4 }, "-=0.25")
        .to(
          [nlR.current, bbR.current],
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 },
          "-=0.2"
        )
        .to(menuToggleR.current, { opacity: 1, duration: 0.3 }, "-=0.3")
        .to(ttR.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.25")
        .to(tbR.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.45")
        .to(
          [dR.current, sR.current],
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 },
          "-=0.3"
        )
        .to(btR.current, { opacity: 1, y: 0, duration: 0.4 }, "-=0.2")
        .to(fR.current, { opacity: 1, y: 0, duration: 0.4 }, "-=0.25")
        .to(
          hR.current,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.0,
            ease: "power4.out",
          },
          "-=0.85"
        );
    }, cR);

    return () => ctx.revert();
  }, []);

  const toggleMobileMenu = () => {
    const menu = mobileMenuR.current;
    if (!menu) return;
    const isOpen = menu.classList.contains("va-mm-open");
    if (isOpen) {
      gsap.to(menu, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.inOut",
        onComplete: () => menu.classList.remove("va-mm-open"),
      });
    } else {
      menu.classList.add("va-mm-open");
      gsap.set(menu, { height: "auto", opacity: 1 });
      const h = menu.offsetHeight;
      gsap.fromTo(
        menu,
        { height: 0, opacity: 0 },
        { height: h, opacity: 1, duration: 0.35, ease: "power2.out" }
      );
    }
  };

  return (
    <section className="va-s" ref={cR}>
      {/* Overlay */}
      <div ref={overlayR} className="va-overlay">
        <div className="va-ol-wrap">
          <div className="va-ol-logo">
            {["H", "E", "L", "M", "I", "O"].map((c, i) => (
              <span
                key={i}
                ref={(el) => (olLettersR.current[i] = el)}
                className="va-ol-letter"
              >
                {c}
              </span>
            ))}
          </div>
          <p ref={olTaglineR} className="va-ol-tagline">
            Where Care Becomes Habit
          </p>
        </div>
      </div>

      {/* Background */}
      <div className="va-bg">
        <div className="va-d va-d1" />
        <div className="va-d va-d2" />
        <div className="va-d va-d3" />
        <div className="va-g va-gl" />
        <div className="va-g va-gr" />
      </div>

      {/* Nav */}
      <nav className="va-nav">
        <div className="va-logo" ref={logoR}>
          <span className="va-logo-text">HELMIO</span>
        </div>
        <div className="va-links" ref={nlR}>
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Pricing</a>
        </div>
        <button className="va-gbtn" ref={bbR}>
          Book Now
        </button>
        <button
          className="va-hamburger"
          ref={menuToggleR}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className="va-mobile-menu" ref={mobileMenuR}>
        <a href="#">Home</a>
        <a href="#">Services</a>
        <a href="#">Pricing</a>
        <button className="va-gbtn va-gbtn-mobile">Book Now</button>
      </div>

      {/* Body */}
      <div className="va-body">
        <div className="va-left">
          <h1 className="va-title">
            <span ref={ttR} style={{ color: "#f4a623" }}>
              ഹെൽമെറ്റ്
            </span>
            <span ref={tbR} style={{ color: "#fff" }}>
              ഫ്രെഷ്‍ ആക്കാം
            </span>
          </h1>
          <p className="va-desc" ref={dR}>
            Professional Helmet Cleaning &amp; Sanitization. <br />
            Get that new helmet feel and sparkling shine.
          </p>
          <p className="va-sub" ref={sR}>
            (ഇനി നിങ്ങളുടെ ഹെൽമെറ്റ് പ്രൊഫഷണൽ വൃത്തിയാക്കാം)
          </p>
          <div className="va-btns" ref={btR}>
            <button className="va-pb">ഇപ്പോൾ ബുക്ക് ചെയ്യുക</button>
            <button className="va-sb">സേവനങ്ങൾ കാണുക</button>
          </div>
          <div className="va-feats" ref={fR}>
            {[
              {
                src: "/motorbike.png",
                en: "Doorstep Service",
                ml: "(വീട്ടുപടിക്കൽ സേവനം)",
              },
              {
                src: "/spray.png",
                en: "Fast Cleaning",
                ml: "(പെട്ടെന്ന് വൃത്തിയാക്കുന്നു)",
              },
              {
                src: "/diamond.png",
                en: "Premium Care",
                ml: "(പ്രീമിയം കെയർ)",
              },
            ].map(({ src, en, ml }) => (
              <div key={en} className="va-fi">
                <img src={src} alt={en} />
                <div>
                  <h4>{en}</h4>
                  <p>{ml}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="va-right">
          <div className="va-hw" ref={hR}>
            <div className="va-hg" />
            <div className="va-hs" />
            <img src="/helmet.png" alt="Helmet" className="va-hi" />
          </div>
        </div>
      </div>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Baloo+Chettan+2:wght@700;800;900&family=Inter:wght@400;500;600;700;800&display=swap");

        * { box-sizing: border-box; }

        /* ── Section ── */
        .va-s {
          position: relative;
          overflow: hidden;
          min-height: 100vh;
          min-height: 100dvh;
          background:
            radial-gradient(ellipse at 30% 50%, #0a5c35 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, #0a5c35 0%, transparent 40%),
            linear-gradient(135deg, #011a0f 0%, #022818 20%, #053d25 45%, #032f1c 65%, #01180d 100%);
          font-family: Inter, sans-serif;
        }

        /* ── Overlay ── */
        .va-overlay {
          position: absolute;
          inset: 0;
          z-index: 50;
          background: #072e22;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .va-ol-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
        }
        .va-ol-logo {
          display: flex;
          align-items: baseline;
          line-height: 1;
        }
        .va-ol-letter {
          display: inline-block;
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(3.2rem, 13vw, 9rem);
          color: #d6e8c0;
          letter-spacing: 0.02em;
          line-height: 1;
        }
        .va-ol-tagline {
          font-family: Inter, sans-serif;
          font-size: clamp(0.55rem, 1.1vw, 0.8rem);
          font-weight: 400;
          color: #d6e8c0;
          letter-spacing: 0.18em;
          opacity: 0.65;
          margin: 0;
          padding-top: 0.15rem;
        }

        /* ── Background ── */
        .va-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .va-d {
          position: absolute;
          top: -10%;
          height: 130%;
          transform: skewX(-20deg);
        }
        .va-d1 { left: 18%; width: 220px; background: rgba(255,255,255,0.025); }
        .va-d2 { left: 48%; width: 150px; background: rgba(0,0,0,0.18); }
        .va-d3 { right: 8%; width: 180px; background: rgba(255,255,255,0.025); }
        .va-g {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
        }
        .va-gl { width: 450px; height: 450px; background: rgba(0,200,100,0.07); left: -5%; top: 25%; }
        .va-gr { width: 550px; height: 550px; background: rgba(0,180,90,0.06); right: -10%; top: -10%; }

        /* ── Navbar ── */
        .va-nav {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.6rem 5rem;
        }
        .va-logo {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.1rem;
        }
        .va-logo-text {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2.6rem;
          color: #d6e8c0;
          letter-spacing: 0.05em;
          line-height: 1;
        }
        .va-links { display: flex; gap: 2.5rem; }
        .va-links a {
          color: rgba(255,255,255,.75);
          text-decoration: none;
          font-weight: 500;
          transition: .3s;
          font-size: 0.95rem;
        }
        .va-links a:hover { color: #fff; }
        .va-gbtn {
          border: 1px solid rgba(255,255,255,0.1);
          outline: none;
          padding: 1rem 1.8rem;
          border-radius: 18px;
          color: #fff;
          cursor: pointer;
          font-size: .9rem;
          font-weight: 600;
          background: rgba(255,255,255,0.07);
          backdrop-filter: blur(12px);
        }

        /* ── Hamburger ── */
        .va-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          z-index: 20;
        }
        .va-hamburger span {
          display: block;
          width: 26px;
          height: 2.5px;
          background: #d6e8c0;
          border-radius: 2px;
          transition: 0.3s;
        }

        /* ── Mobile menu ── */
        .va-mobile-menu {
          display: none;
          overflow: hidden;
          height: 0;
          opacity: 0;
          position: relative;
          z-index: 9;
          background: rgba(7,46,34,0.95);
          backdrop-filter: blur(20px);
          flex-direction: column;
          align-items: center;
          gap: 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .va-mobile-menu a {
          color: rgba(255,255,255,.8);
          text-decoration: none;
          font-weight: 500;
          font-size: 1rem;
          padding: 1rem 0;
          width: 100%;
          text-align: center;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          transition: 0.2s;
        }
        .va-mobile-menu a:hover { color: #fff; background: rgba(255,255,255,0.03); }
        .va-gbtn-mobile { margin: 1rem 0 1.2rem; width: auto; }

        /* ── Body ── */
        .va-body {
          position: relative;
          z-index: 5;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          padding: 1rem 5rem 4rem;
        }
        .va-left { flex: 1; max-width: 700px; }
        .va-title {
          display: flex;
          flex-direction: column;
          line-height: .92;
          margin-bottom: 1.8rem;
          font-family: "Baloo Chettan 2", sans-serif;
        }
        .va-title span {
          display: block;
          font-size: clamp(2.8rem, 7vw, 7rem);
          font-weight: 800;
        }
        .va-desc {
          color: rgba(255,255,255,.82);
          font-size: 1.2rem;
          line-height: 1.7;
          margin-bottom: .5rem;
        }
        .va-sub {
          color: rgba(255,255,255,.48);
          font-size: .95rem;
          font-family: "Baloo Chettan 2", sans-serif;
          margin-bottom: 2.3rem;
        }
        .va-btns {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 3rem;
        }
        .va-pb, .va-sb {
          border: none;
          outline: none;
          padding: 1rem 1.8rem;
          border-radius: 18px;
          font-size: .95rem;
          font-weight: 700;
          cursor: pointer;
          transition: .3s;
          backdrop-filter: blur(10px);
          font-family: "Baloo Chettan 2", sans-serif;
        }
        .va-pb {
          color: #fff;
          background: rgba(255,255,255,.1);
          border: 1px solid rgba(255,255,255,.12);
          box-shadow: 0 10px 30px rgba(0,0,0,.25);
        }
        .va-sb {
          color: rgba(255,255,255,.75);
          background: rgba(255,255,255,.04);
          border: 1px solid rgba(255,255,255,.07);
        }
        .va-pb:hover, .va-sb:hover { transform: translateY(-2px); }
        .va-feats { display: flex; gap: 2rem; flex-wrap: wrap; }
        .va-fi { display: flex; align-items: flex-start; gap: .7rem; }
        .va-fi img {
          width: 28px;
          height: 28px;
          object-fit: contain;
          margin-top: 2px;
          filter: brightness(0) invert(1);
        }
        .va-fi h4 { color: #fff; font-size: .95rem; margin: 0 0 .2rem; }
        .va-fi p {
          color: rgba(255,255,255,.45);
          font-size: .72rem;
          font-family: "Baloo Chettan 2", sans-serif;
          margin: 0;
        }

        /* ── Right / Helmet ── */
        .va-right {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .va-hw {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }
        .va-hg {
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,200,120,.07) 0%, transparent 70%);
          filter: blur(80px);
        }
        .va-hs {
          position: absolute;
          bottom: 5%;
          width: 300px;
          height: 70px;
          background: radial-gradient(circle, rgba(0,0,0,.55) 0%, transparent 75%);
          filter: blur(16px);
        }
        .va-hi {
          position: relative;
          width: 100%;
          max-width: 720px;
          object-fit: contain;
          filter: drop-shadow(0 40px 70px rgba(0,0,0,.5));
        }

        /* ════════════════════════════
           TABLET — max-width: 991px
        ════════════════════════════ */
        @media (max-width: 991px) {
          .va-nav {
            padding: 1.2rem 1.5rem;
          }
          .va-links { display: none !important; }
          .va-gbtn:not(.va-gbtn-mobile) { display: none !important; }
          .va-hamburger { display: flex; }
          .va-mobile-menu { display: flex; }

          /* ── Mobile layout ── */
          .va-body {
            flex-direction: column;
            text-align: center;
            /* FIX 1: Generous top padding so heading breathes below navbar */
            padding: 2rem 1.5rem 2rem;
            gap: 0;
            min-height: calc(100dvh - 72px);
            justify-content: flex-start;
          }

          .va-left {
            max-width: 100%;
            width: 100%;
            flex: 0 0 auto;
          }

          /* FIX 2: Title has proper breathing room from top */
          .va-title {
            /* Comfortable space below navbar */
            margin-top: 0.5rem;
            margin-bottom: 1.2rem;
            line-height: 0.92;
          }
          .va-title span {
            font-size: clamp(2.6rem, 9vw, 4.2rem);
          }

          /* FIX 3: Description spacing */
          .va-desc {
            font-size: 0.9rem;
            line-height: 1.55;
            margin-bottom: 0.5rem;
            color: rgba(255,255,255,.78);
          }
          .va-sub {
            font-size: .78rem;
            /* FIX 4: More gap before buttons */
            margin-bottom: 1.4rem;
          }

          /* Buttons */
          .va-btns {
            justify-content: center;
            gap: 0.75rem;
            /* FIX 5: Clear separation between buttons and features */
            margin-bottom: 1.4rem;
            flex-wrap: nowrap;
          }
          .va-pb, .va-sb {
            flex: 1;
            max-width: none;
            padding: 0.8rem 0.9rem;
            font-size: 0.82rem;
            border-radius: 14px;
            text-align: center;
          }

          /* Features */
          .va-feats {
            justify-content: center;
            gap: 0.5rem 1.2rem;
            flex-wrap: wrap;
            /* FIX 6: Gap below features before helmet */
            margin-bottom: 0;
            padding-bottom: 0;
          }
          .va-fi {
            flex-direction: row;
            align-items: center;
            gap: 0.4rem;
            background: none;
            border: none;
            border-radius: 0;
            padding: 0;
            width: auto;
          }
          .va-fi img {
            width: 15px;
            height: 15px;
            margin-top: 0;
            opacity: 0.7;
          }
          .va-fi h4 {
            font-size: 0.76rem;
            color: rgba(255,255,255,.72);
            white-space: nowrap;
            margin: 0;
          }
          .va-fi p { display: none; }

          /* FIX 7: Helmet section — clear gap from text content */
          .va-right {
            width: 100%;
            flex: 1;
            display: flex;
            align-items: flex-start;
            justify-content: center;
            /* Key fix: proper top margin so helmet doesn't crowd text */
            margin-top: 2rem;
            min-height: 0;
          }
          .va-hw {
            width: 100%;
            display: flex;
            align-items: flex-start;
            justify-content: center;
          }
          .va-hi {
            max-width: none;
            width: 105%;
            margin-left: -2.5%;
            display: block;
            object-fit: contain;
            object-position: top center;
          }

          .va-hg { width: 380px; height: 380px; top: 0; bottom: auto; }
          .va-hs { width: 260px; height: 55px; bottom: 0; top: auto; }

          /* Decorative */
          .va-d1 { width: 140px; left: 10%; }
          .va-d2 { width: 100px; }
          .va-d3 { width: 120px; }
          .va-gl { width: 300px; height: 300px; }
          .va-gr { width: 350px; height: 350px; }
          .va-ol-letter { font-size: clamp(3rem, 12vw, 6rem); }
        }

        /* ════════════════════════════
           MOBILE — max-width: 640px
        ════════════════════════════ */
        @media (max-width: 640px) {
          .va-nav { padding: 1rem 1rem; }
          .va-logo-text { font-size: 2rem; }

          .va-body {
            /* FIX 8: Solid top padding on mobile so heading is never cramped */
            padding: 6.8rem 1.2rem 2rem;
            gap: 0;
          }

          .va-title {
            margin-top: 0;
            margin-bottom: 1rem;
          }
          .va-title span {
            font-size: clamp(2.2rem, 10vw, 3.2rem);
          }

          .va-desc {
            font-size: 0.86rem;
            margin-bottom: 0.4rem;
          }
          .va-sub {
            font-size: .76rem;
            margin-bottom: 1.2rem;
          }

          .va-btns {
            gap: 0.6rem;
            margin-bottom: 1.2rem;
            flex-wrap: nowrap;
          }
          .va-pb, .va-sb {
            padding: 0.75rem 0.6rem;
            font-size: 0.8rem;
            border-radius: 12px;
          }

          .va-feats {
            gap: 0.4rem 0.9rem;
            /* FIX 9: Bottom gap before helmet image */
            margin-bottom: 0;
          }
          .va-fi h4 { font-size: 0.74rem; }
          .va-fi img { width: 14px; height: 14px; }

          /* FIX 10: Ensure helmet has its own breathing room on mobile */
          .va-right {
            margin-top: 1.8rem;
          }
          .va-hi {
            width: 108%;
            margin-left: -4%;
            max-width: none;
          }

          .va-hg { width: 320px; height: 320px; }
          .va-hs { width: 220px; height: 48px; }
          .va-ol-letter { font-size: clamp(2.5rem, 14vw, 4.5rem); }
          .va-ol-tagline { font-size: 0.5rem; letter-spacing: 0.14em; }
          .va-d1 { width: 100px; }
          .va-d2 { width: 70px; }
          .va-d3 { width: 90px; }
          .va-gl { width: 220px; height: 220px; filter: blur(80px); }
          .va-gr { width: 250px; height: 250px; filter: blur(80px); }
        }

        /* ════════════════════════════
           SMALL MOBILE — max-width: 380px
        ════════════════════════════ */
        @media (max-width: 380px) {
          .va-nav { padding: 0.8rem 0.75rem; }
          .va-logo-text { font-size: 1.7rem; }
          .va-hamburger span { width: 22px; height: 2px; }

          .va-body {
            /* FIX 11: Even on tiny screens, maintain top spacing */
            padding: 1.5rem 0.9rem 1.5rem;
          }

          .va-title { margin-bottom: 0.85rem; }
          .va-title span {
            font-size: clamp(1.9rem, 11vw, 2.6rem);
          }

          .va-desc { font-size: .8rem; }
          .va-sub {
            font-size: .72rem;
            margin-bottom: 1rem;
          }

          .va-btns { gap: 0.45rem; margin-bottom: 1rem; }
          .va-pb, .va-sb {
            padding: .65rem 0.45rem;
            font-size: .74rem;
          }

          .va-feats { gap: 0.35rem 0.7rem; }
          .va-fi h4 { font-size: 0.69rem; }

          /* FIX 12: Small screen helmet gap */
          .va-right { margin-top: 1.5rem; }
          .va-hi { width: 108%; margin-left: -4%; max-width: none; }

          .va-hg { width: 260px; height: 260px; }
          .va-hs { width: 180px; height: 38px; }
          .va-ol-letter { font-size: clamp(2rem, 15vw, 3.5rem); }
          .va-ol-tagline { font-size: 0.45rem; }
        }

        /* ════════════════════════════
           LANDSCAPE MOBILE
        ════════════════════════════ */
        @media (max-height: 500px) and (max-width: 991px) {
          .va-s { min-height: auto; padding-bottom: 2rem; }
          .va-body {
            flex-direction: row;
            text-align: left;
            padding: 1rem 1.5rem 1.5rem;
            gap: 1.5rem;
            min-height: auto;
          }
          .va-left { max-width: 55%; }
          .va-title span { font-size: clamp(1.6rem, 5vw, 2.5rem); }
          .va-desc { font-size: .82rem; }
          .va-btns { justify-content: flex-start; flex-wrap: wrap; }
          .va-feats { justify-content: flex-start; }
          .va-hi { max-width: 240px; }
          /* No extra top margin in landscape — horizontal layout handles spacing */
          .va-right { margin-top: 0; }
        }

        /* ════════════════════════════
           LARGE DESKTOP — min-width: 1400px
        ════════════════════════════ */
        @media (min-width: 1400px) {
          .va-nav { padding: 2rem 8rem; }
          .va-body { padding: 2rem 10rem 20rem; }
        }

        /* ── Touch hover reset ── */
        @media (hover: none) {
          .va-pb:hover, .va-sb:hover { transform: none; }
          .va-links a:hover { color: rgba(255,255,255,.75); }
        }
      `}</style>
    </section>
  );
}