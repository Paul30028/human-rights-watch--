import { Link } from "wouter";
import { Heart } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="w-full relative" style={{ backgroundColor: "#efeae2" }}>
      <div className="max-w-[1200px] mx-auto relative">
        <div className="flex flex-col md:flex-row">
          <div
            className="md:w-[38%] bg-white p-7 md:p-8 flex flex-col justify-center z-10 relative"
            style={{ minHeight: "400px" }}
          >
            <div className="mb-2">
              <span
                className="text-xs font-bold uppercase tracking-wider"
                style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#0d6e5f" }}
              >
                Urgent Rescue
              </span>
            </div>
            <h1
              className="text-3xl md:text-[2.15rem] font-bold leading-tight mb-4"
              style={{ fontFamily: "Fraunces, Georgia, serif", color: "#1a2e28" }}
            >
              <a href="#" className="hover:text-emerald-800 transition-colors">
                12,000 animals need a second chance this month
              </a>
            </h1>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#444444", lineHeight: 1.65 }}
            >
              From street dogs in monsoon floods to abandoned cats in winter cities,
              PawHope Global funds emergency rescue, veterinary care, and forever homes —
              powered entirely by supporters like you.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/donate">
                <a
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-white font-bold text-xs uppercase tracking-wider"
                  style={{
                    fontFamily: "DM Sans, Arial, sans-serif",
                    backgroundColor: "#e85c00",
                    borderRadius: "8px",
                  }}
                >
                  <Heart size={14} fill="white" />
                  Donate now
                </a>
              </Link>
              <a
                href="#stories"
                className="text-sm font-bold flex items-center gap-1 hover:underline"
                style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#0d6e5f" }}
              >
                See rescue stories
                <span className="text-base leading-none ml-0.5">›</span>
              </a>
            </div>
          </div>

          <div className="md:w-[62%] relative overflow-hidden" style={{ minHeight: "400px" }}>
            <img
              src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1000&q=80"
              alt="Rescued dog and cat waiting for a home"
              className="w-full h-full object-cover absolute inset-0"
              style={{ minHeight: "400px" }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to right, rgba(15,76,58,0.25) 0%, rgba(0,0,0,0) 50%)",
              }}
            />
            <div className="absolute bottom-4 right-4 z-10">
              <Link href="/donate">
                <a
                  className="flex items-center gap-2 text-white text-xs font-bold px-4 py-2 transition-colors"
                  style={{
                    fontFamily: "DM Sans, Arial, sans-serif",
                    backgroundColor: "rgba(15,76,58,0.85)",
                    border: "1px solid rgba(255,255,255,0.35)",
                    borderRadius: "8px",
                    letterSpacing: "0.02em",
                  }}
                >
                  What is PawHope Global?
                  <Heart size={14} />
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
