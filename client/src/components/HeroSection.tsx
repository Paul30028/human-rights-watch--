import { Plus } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="w-full relative" style={{ backgroundColor: "#f0f0f0" }}>
      <div className="max-w-[1200px] mx-auto relative">
        <div className="flex flex-col md:flex-row">
          {/* Left: Text content */}
          <div
            className="md:w-[38%] bg-white p-7 md:p-8 flex flex-col justify-center z-10 relative"
            style={{ minHeight: "380px" }}
          >
            <div className="mb-2">
              <span
                className="text-xs font-bold uppercase tracking-wider"
                style={{ fontFamily: "Arial, sans-serif", color: "#005b99" }}
              >
                News Release
              </span>
            </div>
            <h1
              className="text-3xl md:text-[2.1rem] font-bold leading-tight mb-4"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif", color: "#1a1a1a" }}
            >
              <a href="#" className="hover:text-blue-800 transition-colors">
                Global Failure to Protect Right to Health in Conflict
              </a>
            </h1>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ fontFamily: "Arial, sans-serif", color: "#444444", lineHeight: 1.6 }}
            >
              Ten years after United Nations Security Council Resolution 2286 was adopted to protect health care in armed conflict, attacks on hospitals and healthcare workers continue.
            </p>
            <div>
              <a
                href="#"
                className="text-sm font-bold flex items-center gap-1 hover:underline"
                style={{ fontFamily: "Arial, sans-serif", color: "#005b99" }}
              >
                Feature: Attacks on Health
                <span className="text-base leading-none ml-0.5">›</span>
              </a>
            </div>
          </div>

          {/* Right: Hero image */}
          <div className="md:w-[62%] relative overflow-hidden" style={{ minHeight: "380px" }}>
            <img
              src="https://images.unsplash.com/photo-1587502537745-84b86da1204f?w=1000&q=80"
              alt="Conflict zone - hospital destruction"
              className="w-full h-full object-cover absolute inset-0"
              style={{ minHeight: "380px" }}
            />
            {/* Subtle dark overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to right, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 50%)",
              }}
            />

            {/* "What is Human Rights Watch?" button */}
            <div className="absolute bottom-4 right-4 z-10">
              <button
                className="flex items-center gap-2 text-white text-xs font-bold px-4 py-2 transition-colors"
                style={{
                  fontFamily: "Arial, sans-serif",
                  backgroundColor: "rgba(0,0,0,0.55)",
                  border: "1px solid rgba(255,255,255,0.35)",
                  letterSpacing: "0.02em",
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.75)")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.55)")}
              >
                What is Human Rights Watch?
                <Plus size={14} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
