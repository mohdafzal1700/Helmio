import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const REELS = [
  {
    id: "DXCNy7vBFCx",
    url: "https://www.instagram.com/reel/DXCNy7vBFCx/",
    tag: "BEFORE & AFTER",
    accentColor: "#6ee7a0",
  },
  {
    id: "DXwOxJSpCue",
    url: "https://www.instagram.com/reel/DXwOxJSpCue/",
    tag: "STEAM WASH",
    accentColor: "#6ee7a0",
  },
  {
    id: "DYE05pOBBWz",
    url: "https://www.instagram.com/reel/DYE05pOBBWz/",
    tag: "REVIEW",
    accentColor: "#f4a623",
  },
  {
    id: "DW0BaZ9CePt",
    url: "https://www.instagram.com/reel/DW0BaZ9CePt/",
    tag: "PROCESS",
    accentColor: "#6ee7a0",
  },
];

function PlayIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="32" fill="rgba(0,0,0,0.45)" />
      <circle cx="32" cy="32" r="31" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
      <polygon points="26,20 48,32 26,44" fill="white" />
    </svg>
  );
}

function VideoModal({ reel, onClose }) {
  const overlayRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    gsap.fromTo(boxRef.current, { scale: 0.88, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "power3.out" });
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      className="rv-modal-overlay"
      ref={overlayRef}
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <div className="rv-modal-box" ref={boxRef}>
        <button className="rv-modal-close" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="rv-modal-video-wrap">
          <div className="rv-iframe-clip">
            <iframe
              src={`https://www.instagram.com/p/${reel.id}/embed/captioned/`}
              className="rv-modal-iframe"
              frameBorder="0"
              scrolling="no"
              allowTransparency="true"
              allow="autoplay; encrypted-media"
              title={reel.tag}
            />
          </div>
        </div>

        <a href={reel.url} target="_blank" rel="noreferrer" className="rv-modal-ig-link">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
          </svg>
          Open on Instagram
        </a>
      </div>
    </div>
  );
}

function ReelCard({ r, index, thumb, loading, cardRef, onClick }) {
  return (
    <div
      className="rv-card"
      ref={cardRef}
      style={{ "--accent": r.accentColor }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      <div className="rv-thumb-wrap">
        {/* Real thumbnail image */}
        {thumb ? (
          <img src={thumb} alt={r.tag} className="rv-thumb-img" />
        ) : (
          /* Fallback while loading */
          <div className="rv-thumb-fallback">
            <div className="rv-fb-num">0{index + 1}</div>
          </div>
        )}

        {/* Always-on overlays */}
        <div className="rv-grain" />
        <div className="rv-dark-overlay" />

        {/* Tag */}
        <span className="rv-tag">{r.tag}</span>

        {/* Play button */}
        <div className="rv-play">
          {loading ? (
            <div className="rv-spinner" />
          ) : (
            <>
              <PlayIcon />
              <span className="rv-play-label">Tap to play</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Reviews() {
  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeReel, setActiveReel] = useState(null);
  const [thumbs, setThumbs] = useState({});
  const [loadingThumbs, setLoadingThumbs] = useState(true);

  // Fetch thumbnails from Instagram oEmbed (no auth needed, public API)
  useEffect(() => {
    const fetchThumbs = async () => {
      const results = {};
      await Promise.all(
        REELS.map(async (r) => {
          try {
            const res = await fetch(
              `https://graph.facebook.com/v18.0/instagram_oembed?url=${encodeURIComponent(r.url)}&fields=thumbnail_url&access_token=YOUR_TOKEN`
            );
            // Instagram oEmbed public endpoint (no token needed for basic thumbnail)
            const res2 = await fetch(
              `https://www.instagram.com/oembed/?url=${encodeURIComponent(r.url)}`
            );
            if (res2.ok) {
              const data = await res2.json();
              if (data.thumbnail_url) results[r.id] = data.thumbnail_url;
            }
          } catch (_) {}
        })
      );
      setThumbs(results);
      setLoadingThumbs(false);
    };
    fetchThumbs();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headRef.current, { opacity: 0, y: -28 }, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: headRef.current, start: "top 85%" },
      });
      gsap.fromTo(cardRefs.current, { opacity: 0, y: 50, scale: 0.94 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: trackRef.current, start: "top 82%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="rv-s" ref={sectionRef} id="reviews">
      <div className="rv-bg" aria-hidden="true">
        <div className="rv-d rv-d1" /><div className="rv-d rv-d2" /><div className="rv-d rv-d3" />
        <div className="rv-g rv-gl" /><div className="rv-g rv-gr" />
      </div>

      <div className="rv-head" ref={headRef}>
        <div className="rv-head-left">
          <span className="rv-eyebrow">Real Customers. Real Results.</span>
          <h2 className="rv-big-title">
            <span className="rv-t-dim">REELS &</span>
            <span className="rv-t-white"> REVIEWS</span>
          </h2>
        </div>
        <p className="rv-head-sub">See how we transform helmets — straight from our Instagram.</p>
      </div>

      <div className="rv-track-wrap">
        <div className="rv-track" ref={trackRef}>
          {REELS.map((r, i) => (
            <ReelCard
              key={r.id}
              r={r}
              index={i}
              thumb={thumbs[r.id]}
              loading={loadingThumbs && !thumbs[r.id]}
              cardRef={(el) => (cardRefs.current[i] = el)}
              onClick={() => setActiveReel(r)}
            />
          ))}
        </div>
        <div className="rv-fade rv-fade-left" />
        <div className="rv-fade rv-fade-right" />
      </div>

      <div className="rv-cta">
        <span className="rv-cta-text">Want yours to look this good?</span>
        <a href="#contact" className="rv-cta-btn">Book a Cleaning →</a>
      </div>

      {activeReel && <VideoModal reel={activeReel} onClose={() => setActiveReel(null)} />}

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Outfit:wght@400;500;600&display=swap");

        .rv-s {
          position:relative;padding:6rem 0 5rem;overflow:hidden;
          font-family:'Outfit',sans-serif;
          background:
            radial-gradient(ellipse at 70% 50%,#0a5c35 0%,transparent 50%),
            radial-gradient(ellipse at 20% 80%,#0a5c35 0%,transparent 40%),
            linear-gradient(135deg,#011a0f 0%,#022818 20%,#053d25 45%,#032f1c 65%,#01180d 100%);
        }
        .rv-bg{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;}
        .rv-d{position:absolute;top:-10%;height:130%;transform:skewX(-20deg);}
        .rv-d1{left:10%;width:200px;background:rgba(255,255,255,0.018);}
        .rv-d2{left:40%;width:140px;background:rgba(0,0,0,0.12);}
        .rv-d3{right:12%;width:170px;background:rgba(255,255,255,0.018);}
        .rv-g{position:absolute;border-radius:50%;filter:blur(120px);}
        .rv-gl{width:500px;height:500px;background:rgba(0,200,100,0.06);left:-8%;top:20%;}
        .rv-gr{width:450px;height:450px;background:rgba(0,180,90,0.05);right:-8%;bottom:0;}

        .rv-head{
          position:relative;z-index:2;
          display:flex;align-items:flex-end;justify-content:space-between;
          gap:2rem;padding:0 5rem 3rem;opacity:0;
        }
        .rv-eyebrow{display:block;font-size:0.62rem;font-weight:600;letter-spacing:0.28em;color:rgba(214,232,192,0.32);text-transform:uppercase;margin-bottom:0.5rem;}
        .rv-big-title{margin:0;font-family:'Rajdhani',sans-serif;font-size:clamp(2.8rem,5vw,6.5rem);line-height:0.88;letter-spacing:0.01em;}
        .rv-t-dim{color:rgba(214,232,192,0.17);}
        .rv-t-white{color:#fff;}
        .rv-head-sub{max-width:220px;font-size:0.82rem;color:rgba(255,255,255,0.35);line-height:1.7;margin:0;text-align:right;padding-bottom:0.3rem;}

        .rv-track-wrap{position:relative;z-index:2;padding:0 5rem;}
        .rv-track{
          display:flex;gap:1.4rem;overflow-x:auto;padding:0.5rem 0 1.4rem;
          scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;
          scrollbar-width:thin;scrollbar-color:rgba(110,231,160,0.15) transparent;
        }
        .rv-track::-webkit-scrollbar{height:3px;}
        .rv-track::-webkit-scrollbar-track{background:transparent;}
        .rv-track::-webkit-scrollbar-thumb{background:rgba(110,231,160,0.18);border-radius:2px;}
        .rv-fade{position:absolute;top:0;bottom:0;width:80px;z-index:3;pointer-events:none;}
        .rv-fade-left{left:5rem;background:linear-gradient(to right,#011a0f,transparent);}
        .rv-fade-right{right:5rem;background:linear-gradient(to left,#011a0f,transparent);}

        /* Card */
        .rv-card{
          flex:0 0 220px;scroll-snap-align:start;
          border-radius:18px;overflow:hidden;
          border:1px solid rgba(255,255,255,0.09);
          cursor:pointer;opacity:0;
          transition:border-color 0.28s,transform 0.28s,box-shadow 0.28s;
        }
        .rv-card:hover{
          border-color:rgba(110,231,160,0.4);
          transform:translateY(-6px);
          box-shadow:0 24px 60px rgba(0,0,0,0.45);
        }
        .rv-thumb-wrap{
          position:relative;width:100%;
          aspect-ratio:9/16;overflow:hidden;
        }

        /* Actual thumbnail image */
        .rv-thumb-img{
          position:absolute;inset:0;
          width:100%;height:100%;
          object-fit:cover;object-position:center;
          display:block;
          transition:transform 0.5s ease;
        }
        .rv-card:hover .rv-thumb-img{transform:scale(1.06);}

        /* Fallback */
        .rv-thumb-fallback{
          position:absolute;inset:0;
          background:linear-gradient(145deg,#0a3d20 0%,#053018 40%,#041f10 100%);
          display:flex;align-items:center;justify-content:center;
        }
        .rv-fb-num{
          font-family:'Rajdhani',sans-serif;
          font-size:6rem;font-weight:700;
          color:rgba(255,255,255,0.05);
          position:absolute;bottom:-0.1em;right:0.3rem;
          line-height:1;letter-spacing:-0.04em;
        }

        /* Overlays — always on top of image */
        .rv-grain{
          position:absolute;inset:0;pointer-events:none;z-index:2;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
          background-size:180px;opacity:0.3;mix-blend-mode:overlay;
        }
        /* Dark overlay so play button & tag are always readable */
        .rv-dark-overlay{
          position:absolute;inset:0;z-index:3;
          background:rgba(0,0,0,0.28);
          transition:background 0.3s;
        }
        .rv-card:hover .rv-dark-overlay{background:rgba(0,0,0,0.18);}

        .rv-tag{
          position:absolute;top:0.75rem;left:0.75rem;z-index:5;
          font-size:0.42rem;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;
          color:var(--accent,#6ee7a0);border:1px solid var(--accent,#6ee7a0);
          padding:0.11rem 0.48rem;border-radius:100px;
          background:rgba(0,0,0,0.45);backdrop-filter:blur(6px);
        }
        .rv-play{
          position:absolute;inset:0;z-index:4;
          display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.7rem;
        }
        .rv-play-label{
          font-size:0.6rem;color:rgba(255,255,255,0.6);
          letter-spacing:0.12em;text-transform:uppercase;font-weight:600;
          transition:color 0.2s;
        }
        .rv-card:hover .rv-play-label{color:rgba(255,255,255,0.9);}

        /* Spinner for loading state */
        .rv-spinner{
          width:36px;height:36px;border-radius:50%;
          border:2px solid rgba(255,255,255,0.1);
          border-top-color:rgba(255,255,255,0.5);
          animation:rv-spin 0.8s linear infinite;
        }
        @keyframes rv-spin{to{transform:rotate(360deg);}}

        /* CTA */
        .rv-cta{
          position:relative;z-index:2;
          margin:2.5rem 5rem 0;padding:1.4rem 2.5rem;
          border-radius:16px;border:1px solid rgba(255,255,255,0.07);
          background:rgba(255,255,255,0.03);
          display:flex;align-items:center;justify-content:space-between;gap:1rem;
          backdrop-filter:blur(10px);
        }
        .rv-cta-text{font-size:1rem;color:rgba(255,255,255,0.6);font-weight:500;}
        .rv-cta-btn{
          display:inline-flex;align-items:center;
          padding:0.75rem 1.6rem;border-radius:12px;
          border:1px solid rgba(110,231,160,0.3);background:rgba(110,231,160,0.08);
          color:#6ee7a0;font-family:'Outfit',sans-serif;font-size:0.85rem;font-weight:700;
          text-decoration:none;transition:all 0.25s;white-space:nowrap;
        }
        .rv-cta-btn:hover{background:rgba(110,231,160,0.16);transform:translateY(-2px);}

        /* Modal */
        .rv-modal-overlay{
          position:fixed;inset:0;z-index:1000;
          background:rgba(0,0,0,0.9);backdrop-filter:blur(14px);
          display:flex;align-items:center;justify-content:center;padding:1rem;
        }
        .rv-modal-box{
          position:relative;
          display:flex;flex-direction:column;align-items:center;gap:0.8rem;
          width:100%;max-width:340px;
        }
        .rv-modal-close{
          position:absolute;top:-2.8rem;right:0;
          background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.15);
          border-radius:50%;width:36px;height:36px;
          display:flex;align-items:center;justify-content:center;
          color:#fff;cursor:pointer;transition:background 0.2s;
        }
        .rv-modal-close:hover{background:rgba(255,255,255,0.2);}
        .rv-modal-video-wrap{
          width:100%;border-radius:16px;overflow:hidden;
          background:#000;aspect-ratio:9/16;position:relative;
        }
        .rv-iframe-clip{position:absolute;inset:0;overflow:hidden;}
        .rv-modal-iframe{
          width:100%;height:800px;border:none;display:block;
          margin-top:-52px;
        }
        .rv-modal-ig-link{
          display:flex;align-items:center;gap:0.4rem;
          font-size:0.75rem;color:rgba(214,232,192,0.45);
          text-decoration:none;font-family:'Outfit',sans-serif;transition:color 0.2s;
        }
        .rv-modal-ig-link:hover{color:#6ee7a0;}

        @media(max-width:960px){
          .rv-head{padding:0 1.5rem 2rem;flex-direction:column;align-items:flex-start;}
          .rv-head-sub{text-align:left;max-width:100%;}
          .rv-track-wrap{padding:0 1rem;}
          .rv-fade-left{left:1rem;}
          .rv-fade-right{right:1rem;}
          .rv-cta{margin:2rem 1.5rem 0;flex-direction:column;text-align:center;}
        }
        @media(max-width:640px){
          .rv-s{padding:4rem 0 3rem;}
          .rv-card{flex:0 0 170px;}
          .rv-big-title{font-size:clamp(2.2rem,8vw,3.5rem);}
          .rv-modal-box{max-width:280px;}
        }
      `}</style>
    </section>
  );
}