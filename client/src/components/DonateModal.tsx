import { useState, useEffect } from "react";
import { X, PawPrint } from "lucide-react";
import { Link } from "wouter";

export default function DonateModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 2800);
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
        style={{ maxWidth: "420px", borderRadius: "12px" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute top-2 right-2 z-20 text-white hover:text-white/80 transition-colors flex items-center justify-center"
          style={{
            backgroundColor: "rgba(0,0,0,0.5)",
            width: "28px",
            height: "28px",
            borderRadius: "6px",
          }}
        >
          <X size={14} />
        </button>

        <div className="relative" style={{ height: "200px" }}>
          <img
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80"
            alt="Happy rescued dogs"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute top-3 left-3 flex items-center gap-1.5 text-white text-xs font-bold px-2 py-1.5"
            style={{
              fontFamily: "DM Sans, Arial, sans-serif",
              backgroundColor: "#0f4c3a",
              borderRadius: "8px",
            }}
          >
            <PawPrint size={14} />
            PawHope
          </div>
        </div>

        <div style={{ backgroundColor: "#0f4c3a" }} className="p-6">
          <h3
            className="font-bold text-white mb-3"
            style={{
              fontFamily: "Fraunces, Georgia, serif",
              letterSpacing: "0.02em",
              fontSize: "1.25rem",
              lineHeight: 1.3,
            }}
          >
            Every gift saves a life
          </h3>
          <p
            className="text-white/85 text-sm leading-relaxed mb-5"
            style={{ fontFamily: "DM Sans, Arial, sans-serif", lineHeight: 1.6 }}
          >
            Right now, shelters and street teams need food, medicine, and transport.
            Donate from anywhere in the world — multi-currency, monthly or one-time.
          </p>
          <Link href="/donate">
            <a
              className="inline-block px-7 py-2.5 text-white font-bold text-sm uppercase tracking-wider transition-colors"
              style={{
                fontFamily: "DM Sans, Arial, sans-serif",
                backgroundColor: "#e85c00",
                borderRadius: "8px",
                letterSpacing: "0.08em",
              }}
              onClick={() => setOpen(false)}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c94f00")}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#e85c00")}
            >
              DONATE
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
}
