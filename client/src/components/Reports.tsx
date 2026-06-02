import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const reports = [
  {
    id: 1,
    title: '"Casting Us Aside to Die"',
    subtitle: "Cuban and Other Third-Country Nationals Deported from the US to Mexico",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    badgeColor: "#1a3a5c",
  },
  {
    id: 2,
    title: "From Bogotá to El Fasher",
    subtitle: "The UAE's Role in the Deployment of Colombian Fighters and Other Backing to the Rapid Support Forces in Sudan",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80",
    badgeColor: "#2d5a27",
  },
  {
    id: 3,
    title: '"Without Education, There Will Be Nothing"',
    subtitle: "School Fees and other Barriers to Education in Liberia",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
    badgeColor: "#5a2d27",
  },
  {
    id: 4,
    title: '"Skeletons and Skulls Scattered Everywhere"',
    subtitle: "Arakan Army Massacre of Rohingya Muslims in Hoyyar Siri, Myanmar",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80",
    badgeColor: "#3d3d1a",
  },
  {
    id: 5,
    title: '"We Are Civilians!"',
    subtitle: "Killings, Sexual Violence, and Abductions by the M23 and Rwandan Forces in Uvira, DRC",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80",
    badgeColor: "#1a1a5a",
  },
  {
    id: 6,
    title: "Looking the Other Way",
    subtitle: "EU Failure to Prevent Surveillance Exports to Rights Violators",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
    badgeColor: "#2d1a5a",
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
    <section className="w-full py-8" style={{ backgroundColor: "#f5f5f5", borderBottom: "1px solid #e5e5e5" }}>
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Header */}
        <div className="flex items-end justify-between mb-1">
          <h2
            className="text-xl font-bold pb-1.5 inline-block"
            style={{
              fontFamily: "Arial, sans-serif",
              color: "#1a1a1a",
              borderBottom: "2px solid #005b99",
            }}
          >
            Reports
          </h2>
          <a
            href="#"
            className="text-sm font-bold flex items-center gap-1 hover:underline mb-1"
            style={{ fontFamily: "Arial, sans-serif", color: "#005b99" }}
          >
            See more <span>›</span>
          </a>
        </div>
        <p
          className="text-sm mb-5"
          style={{ fontFamily: "Arial, sans-serif", color: "#666" }}
        >
          Our deepest research, for people who want all the facts.
        </p>

        {/* Report cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {visibleReports.map((report) => (
            <a
              key={report.id}
              href="#"
              className="block group relative overflow-hidden"
              style={{ aspectRatio: "4/3" }}
            >
              <img
                src={report.image}
                alt={report.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Dark overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.88) 45%, rgba(0,0,0,0.15) 100%)",
                }}
              />
              {/* HRW logo badge */}
              <div
                className="absolute top-3 left-3 text-white font-bold leading-tight px-2 py-1.5"
                style={{
                  fontFamily: "Arial, sans-serif",
                  backgroundColor: report.badgeColor,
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
              {/* Text content */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3
                  className="text-white font-bold text-sm leading-snug mb-1"
                  style={{ fontFamily: "Arial, sans-serif" }}
                >
                  {report.title}
                </h3>
                <p
                  className="text-white/75 text-xs leading-snug"
                  style={{ fontFamily: "Arial, sans-serif" }}
                >
                  {report.subtitle}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-center gap-3 mt-5">
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className="w-8 h-8 flex items-center justify-center border border-gray-300 bg-white hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderRadius: 0 }}
          >
            <ChevronLeft size={15} />
          </button>
          <div className="flex gap-1.5">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className="w-2 h-2 rounded-full transition-colors"
                style={{ backgroundColor: i === currentIndex ? "#005b99" : "#cccccc" }}
              />
            ))}
          </div>
          <button
            onClick={next}
            disabled={currentIndex === maxIndex}
            className="w-8 h-8 flex items-center justify-center border border-gray-300 bg-white hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderRadius: 0 }}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
