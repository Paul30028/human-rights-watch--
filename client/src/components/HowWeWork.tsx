import { Link } from "wouter";

export default function HowWeWork() {
  const stats = [
    { number: "40+", label: "countries with active rescues" },
    { number: "85k", label: "animals helped last year" },
    { number: "12k", label: "volunteers worldwide" },
    { number: "0%", label: "government funding" },
  ];

  return (
    <section
      id="impact"
      className="w-full py-10"
      style={{ backgroundColor: "#f7f5f1", borderBottom: "1px solid #e8e2d9" }}
    >
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-10">
          <div className="md:w-[55%]">
            <h2
              className="text-xl font-bold pb-1.5 mb-5 inline-block"
              style={{
                fontFamily: "DM Sans, Arial, sans-serif",
                color: "#1a2e28",
                borderBottom: "2px solid #0d6e5f",
              }}
            >
              How We Help
            </h2>

            <div className="space-y-4">
              <p style={{ fontFamily: "DM Sans, Arial, sans-serif", fontSize: "0.9rem", color: "#333", lineHeight: 1.65 }}>
                <strong>Rescue:</strong> We partner with local shelters and street teams to pull animals from danger — floods, abuse, neglect, and overcrowded facilities.
              </p>
              <p style={{ fontFamily: "DM Sans, Arial, sans-serif", fontSize: "0.9rem", color: "#333", lineHeight: 1.65 }}>
                <strong>Heal:</strong> Your gifts fund surgery, vaccines, nutrition, and rehabilitation so every animal can recover with dignity.
              </p>
              <p style={{ fontFamily: "DM Sans, Arial, sans-serif", fontSize: "0.9rem", color: "#333", lineHeight: 1.65 }}>
                <strong>Home:</strong> We place pets with foster and forever families, and support communities with spay/neuter and education programs.
              </p>
            </div>

            <Link href="/donate">
              <a
                className="mt-6 inline-block px-5 py-2.5 text-white font-bold text-xs uppercase tracking-wider transition-colors"
                style={{
                  fontFamily: "DM Sans, Arial, sans-serif",
                  backgroundColor: "#0d6e5f",
                  borderRadius: "8px",
                  letterSpacing: "0.08em",
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#0a564a")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#0d6e5f")}
              >
                FUND A RESCUE
              </a>
            </Link>
          </div>

          <div className="md:w-[45%] grid grid-cols-2 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span
                  className="text-4xl font-bold"
                  style={{ fontFamily: "Fraunces, Georgia, serif", color: "#0d6e5f" }}
                >
                  {stat.number}
                </span>
                <span
                  className="text-sm mt-1"
                  style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#666" }}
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
