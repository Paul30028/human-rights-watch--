export default function HowWeWork() {
  const stats = [
    { number: "80", label: "nationalities represented" },
    { number: "100+", label: "countries worked on" },
    { number: "400+", label: "global audience members" },
    { number: "0%", label: "government funding" },
  ];

  return (
    <section className="w-full py-10" style={{ backgroundColor: "#f5f5f5", borderBottom: "1px solid #e5e5e5" }}>
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Left: Description */}
          <div className="md:w-[55%]">
            <h2
              className="text-xl font-bold pb-1.5 mb-5 inline-block"
              style={{
                fontFamily: "Arial, sans-serif",
                color: "#1a1a1a",
                borderBottom: "2px solid #005b99",
              }}
            >
              How We Work
            </h2>

            <div className="space-y-4">
              <p style={{ fontFamily: "Arial, sans-serif", fontSize: "0.9rem", color: "#333", lineHeight: 1.65 }}>
                <strong>Investigate:</strong> We investigate human rights abuses globally.
              </p>
              <p style={{ fontFamily: "Arial, sans-serif", fontSize: "0.9rem", color: "#333", lineHeight: 1.65 }}>
                <strong>Expose:</strong> We publish our findings, share the stories of those affected by abuses, and speak out against injustice.
              </p>
              <p style={{ fontFamily: "Arial, sans-serif", fontSize: "0.9rem", color: "#333", lineHeight: 1.65 }}>
                <strong>Change:</strong> We mobilize the public and press governments to enforce rights-respecting laws, change policy, and deliver justice.
              </p>
            </div>

            <a
              href="#"
              className="mt-6 inline-block px-5 py-2.5 text-white font-bold text-xs uppercase tracking-wider transition-colors"
              style={{
                fontFamily: "Arial, sans-serif",
                backgroundColor: "#005b99",
                borderRadius: 0,
                letterSpacing: "0.08em",
              }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#003d6b")}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#005b99")}
            >
              LEARN MORE
            </a>
          </div>

          {/* Right: Stats */}
          <div className="md:w-[45%] grid grid-cols-2 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span
                  className="text-4xl font-bold"
                  style={{ fontFamily: "Arial, sans-serif", color: "#1a1a1a" }}
                >
                  {stat.number}
                </span>
                <span
                  className="text-sm mt-1"
                  style={{ fontFamily: "Arial, sans-serif", color: "#666" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
