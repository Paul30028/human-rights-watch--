import { Link } from "wouter";

export default function TopBanner() {
  return (
    <div className="w-full py-2 relative" style={{ backgroundColor: "#0d6e5f" }}>
      <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-center gap-4">
        <span
          className="text-white text-xs"
          style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
        >
          Winter emergency: help us rescue abandoned pets and fund life-saving medical care worldwide.
        </span>
        <Link
          href="/donate"
          className="text-white font-bold text-xs uppercase tracking-wider px-3 py-1 flex-shrink-0 transition-colors"
          style={{
            fontFamily: "DM Sans, Arial, sans-serif",
            backgroundColor: "#e85c00",
            borderRadius: "6px",
            letterSpacing: "0.06em",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c94f00")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#e85c00")}
        >
          DONATE NOW
        </Link>
      </div>
    </div>
  );
}
