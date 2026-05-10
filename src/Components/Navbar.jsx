export default function Navbar() {
  return (
    <nav
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.25rem 2.5rem",
      }}
    >
      {/* Logo Left */}
      <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: "1.5rem", letterSpacing: "0.15em", color: "white", textTransform: "uppercase" }}>
        HELMIO
      </div>

      {/* Nav Links Center */}
      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        {["Home", "Services", "Pricing"].map(link => (
          <a key={link} href="#"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: "0.875rem", color: "white", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color = "#f5a623"}
            onMouseLeave={e => e.currentTarget.style.color = "white"}
          >{link}</a>
        ))}
        <button
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.875rem", padding: "0.45rem 1.3rem", borderRadius: "9999px", border: "1.5px solid white", background: "transparent", color: "white", cursor: "pointer", transition: "all 0.3s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "#0f3d22"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "white"; }}
        >Book Now</button>
      </div>

      {/* Brand Right */}
      <div style={{ textAlign: "right" }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: "1.5rem", letterSpacing: "0.15em", color: "white", textTransform: "uppercase", lineHeight: 1.1 }}>
          HELMIO
        </div>
        <div style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.65)", fontSize: "0.7rem",  letterSpacing: "0.03em" }}>
          Where Care Becomes Habit
        </div>
      </div>
    </nav>
  );
}