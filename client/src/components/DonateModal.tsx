import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function DonateModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(0,0,0,0.65)" }}
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full overflow-hidden shadow-2xl"
        style={{ maxWidth: "420px", borderRadius: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-2 right-2 z-20 text-white hover:text-white/80 transition-colors flex items-center justify-center"
          style={{
            backgroundColor: "rgba(0,0,0,0.5)",
            width: "24px",
            height: "24px",
            borderRadius: "2px",
          }}
        >
          <X size={14} />
        </button>

        {/* Rainbow image */}
        <div className="relative" style={{ height: "200px" }}>
          <img
            src="https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=600&q=80"
            alt="LGBT Pride - Rainbow"
            className="w-full h-full object-cover"
          />
          {/* HRW Logo overlay */}
          <div
            className="absolute top-3 left-3 text-white text-xs font-bold leading-tight px-2 py-1.5"
            style={{
              fontFamily: "Arial, sans-serif",
              backgroundColor: "#1a3a5c",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              lineHeight: 1.3,
              fontSize: "0.58rem",
            }}
          >
            <div>HUMAN</div>
            <div>RIGHTS</div>
            <div>WATCH</div>
          </div>
        </div>

        {/* Content */}
        <div style={{ backgroundColor: "#1a3a5c" }} className="p-6">
          <h3
            className="font-bold text-white mb-3"
            style={{
              fontFamily: "Arial, sans-serif",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              fontSize: "1.1rem",
              lineHeight: 1.3,
            }}
          >
            LGBT RIGHTS<br />ARE HUMAN RIGHTS
          </h3>
          <p
            className="text-white/85 text-sm leading-relaxed mb-5"
            style={{ fontFamily: "Arial, sans-serif", lineHeight: 1.6 }}
          >
            With continued attacks on LGBT people worldwide, we need supporters like you to make a gift right now to power our work to protect marginalized communities. This Pride Month, make a gift to help protect human rights!
          </p>
          <a
            href="#"
            className="inline-block px-7 py-2.5 text-white font-bold text-sm uppercase tracking-wider transition-colors"
            style={{
              fontFamily: "Arial, sans-serif",
              backgroundColor: "#e85c00",
              borderRadius: 0,
              letterSpacing: "0.08em",
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c94f00")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#e85c00")}
          >
            DONATE
          </a>
        </div>
      </div>
    </div>
  );
}
