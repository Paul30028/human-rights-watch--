import { useState } from "react";
import { ChevronLeft, ChevronRight, PawPrint } from "lucide-react";

const reports = [
  {
    id: 1,
    title: "Street to Safety",
    subtitle: "How community feeders and clinics cut street dog suffering",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80",
    badgeColor: "#0f4c3a",
  },
  {
    id: 2,
    title: "After the Flood",
    subtitle: "Rapid-response rescue playbook for climate disasters",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80",
    badgeColor: "#1a5c4a",
  },
  {
    id: 3,
    title: "Senior Pets Deserve Homes",
    subtitle: "Breaking barriers for older dogs and cats in shelters",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=600&q=80",
    badgeColor: "#3d5c1a",
  },
  {
    id: 4,
    title: "Spay/Neuter That Scales",
    subtitle: "Lessons from high-volume clinics across three continents",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=80",
    badgeColor: "#0d4c6e",
  },
  {
    id: 5,
    title: "Foster First",
    subtitle: "Building foster networks that empty shelter cages",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&q=80",
    badgeColor: "#5c3a1a",
  },
  {
    id: 6,
    title: "Donor Impact Report 2025",
    subtitle: "Where every gift went — transparent results for supporters",
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&q=80",
    badgeColor: "#3a1a5c",
  },
];

const VISIBLE = 3;

export default function Reports() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = reports.length - VISIBLE;

  const prev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const next = () => setCurrentIndex((i) => Math.min(maxIndex, i + 1));

  const visibleReports = reports.slice(currentIndex, currentIndex + VISIBLE);

  return (
    <section
      id="programs"
      className="w-full py-8"
      style={{ backgroundColor: "#f7f5f1", borderBottom: "1px solid #e8e2d9" }}
    >
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-end justify-between mb-1">
          <h2
            className="text-xl font-bold pb-1.5 inline-block"
            style={{
              fontFamily: "DM Sans, Arial, sans-serif",
              color: "#1a2e28",
              borderBottom: "2px solid #0d6e5f",
            }}
          >
            Impact Reports
          </h2>
          <a
            href="#"
            className="text-sm font-bold flex items-center gap-1 hover:underline mb-1"
            style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#0d6e5f" }}
          >
            See more <span>›</span>
          </a>
        </div>
        <p className="text-sm mb-5" style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#666" }}>
          Deep research and field lessons for people who want the full story.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {visibleReports.map((report) => (
            <a
              key={report.id}
              href="#"
              className="block group relative overflow-hidden"
              style={{ aspectRatio: "4/3", borderRadius: "10px" }}
            >
              <img
                src={report.image}
                alt={report.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.88) 45%, rgba(0,0,0,0.15) 100%)",
                }}
              />
              <div
                className="absolute top-3 left-3 flex items-center gap-1 text-white font-bold px-2 py-1.5"
                style={{
                  fontFamily: "DM Sans, Arial, sans-serif",
                  backgroundColor: report.badgeColor,
                  borderRadius: "6px",
                  fontSize: "0.7rem",
                }}
              >
                <PawPrint size={12} />
                PawHope
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3
                  className="text-white font-bold text-sm leading-snug mb-1"
                  style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
                >
                  {report.title}
                </h3>
                <p
                  className="text-white/75 text-xs leading-snug"
                  style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
                >
                  {report.subtitle}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="flex items-center justify-center gap-3 mt-5">
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className="w-8 h-8 flex items-center justify-center border border-gray-300 bg-white hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderRadius: "6px" }}
          >
            <ChevronLeft size={15} />
          </button>
          <div className="flex gap-1.5">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className="w-2 h-2 rounded-full transition-colors"
                style={{ backgroundColor: i === currentIndex ? "#0d6e5f" : "#cccccc" }}
              />
            ))}
          </div>
          <button
            onClick={next}
            disabled={currentIndex === maxIndex}
            className="w-8 h-8 flex items-center justify-center border border-gray-300 bg-white hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderRadius: "6px" }}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
