export default function DonateBanner() {
  return (
    <section
      className="w-full py-16"
      style={{ backgroundColor: "#1a3a5c" }}
    >
      <div className="max-w-[1200px] mx-auto px-4 text-center">
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "Arial, sans-serif" }}
        >
          Defend Rights. Secure Justice.
        </h2>
        <p
          className="text-white/80 text-base mb-8"
          style={{ fontFamily: "Arial, sans-serif" }}
        >
          Your gift helps support and sustain our global mission.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a
            href="#"
            className="px-8 py-3 font-bold text-sm uppercase tracking-wider text-white transition-colors"
            style={{
              fontFamily: "Arial, sans-serif",
              backgroundColor: "#e85c00",
              borderRadius: 0,
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c94f00")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#e85c00")}
          >
            GIVE MONTHLY
          </a>
          <a
            href="#"
            className="px-8 py-3 font-bold text-sm uppercase tracking-wider text-white transition-colors"
            style={{
              fontFamily: "Arial, sans-serif",
              border: "2px solid white",
              borderRadius: 0,
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
          >
            MAKE A ONE-TIME GIFT
          </a>
        </div>
      </div>
    </section>
  );
}
