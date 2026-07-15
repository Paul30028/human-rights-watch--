import { Link } from "wouter";

export default function DonateBanner() {
  return (
    <section className="w-full py-16" style={{ backgroundColor: "#0f4c3a" }}>
      <div className="max-w-[1200px] mx-auto px-4 text-center">
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "Fraunces, Georgia, serif" }}
        >
          Rescue. Heal. Find a home.
        </h2>
        <p
          className="text-white/80 text-base mb-8 max-w-xl mx-auto"
          style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
        >
          Donors from every continent keep our clinics open and our rescue teams on the ground.
          Give once or monthly — in your local currency.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link href="/donate">
            <a
              className="px-8 py-3 font-bold text-sm uppercase tracking-wider text-white transition-colors"
              style={{
                fontFamily: "DM Sans, Arial, sans-serif",
                backgroundColor: "#e85c00",
                borderRadius: "8px",
              }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c94f00")}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#e85c00")}
            >
              GIVE MONTHLY
            </a>
          </Link>
          <Link href="/donate">
            <a
              className="px-8 py-3 font-bold text-sm uppercase tracking-wider text-white transition-colors"
              style={{
                fontFamily: "DM Sans, Arial, sans-serif",
                border: "2px solid white",
                borderRadius: "8px",
              }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)")}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              MAKE A ONE-TIME GIFT
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
}
