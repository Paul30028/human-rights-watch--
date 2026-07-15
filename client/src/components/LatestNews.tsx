import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const newsItems = [
  {
    id: 1,
    title: "Flood Rescues: 340 Dogs Saved After Monsoon in South Asia",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80",
  },
  {
    id: 2,
    title: "Mobile Clinic Treats 500 Street Cats in One Weekend",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80",
  },
  {
    id: 3,
    title: "Puppy Mill Closure: 89 Dogs Headed to Foster Homes",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80",
  },
  {
    id: 4,
    title: "Senior Sanctuary Opens for Abandoned Older Pets",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&q=80",
  },
  {
    id: 5,
    title: "Community Spay/Neuter Drive Hits Record Numbers",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80",
  },
  {
    id: 6,
    title: "Volunteers Airlift Injured Wildlife After Wildfires",
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&q=80",
  },
  {
    id: 7,
    title: "Adopt-a-Thon: 1,200 Forever Homes in 48 Hours",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&q=80",
  },
  {
    id: 8,
    title: "New Shelter Partnerships Across Latin America",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&q=80",
  },
];

const VISIBLE = 4;

export default function LatestNews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = newsItems.length - VISIBLE;

  const prev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const next = () => setCurrentIndex((i) => Math.min(maxIndex, i + 1));

  const visibleItems = newsItems.slice(currentIndex, currentIndex + VISIBLE);

  return (
    <section
      id="stories"
      className="w-full py-8"
      style={{ backgroundColor: "white", borderBottom: "1px solid #e8e2d9" }}
    >
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <h2
            className="text-xl font-bold pb-1.5"
            style={{
              fontFamily: "DM Sans, Arial, sans-serif",
              color: "#1a2e28",
              borderBottom: "2px solid #0d6e5f",
            }}
          >
            Latest Rescues
          </h2>
          <a
            href="#"
            className="text-sm font-bold flex items-center gap-1 hover:underline"
            style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#0d6e5f" }}
          >
            More stories <span>›</span>
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {visibleItems.map((item) => (
            <div key={item.id} className="flex flex-col group">
              <a href="#" className="block overflow-hidden mb-2 flex-shrink-0" style={{ borderRadius: "8px" }}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover group-hover:opacity-90 transition-opacity"
                  style={{ aspectRatio: "16/9" }}
                />
              </a>
              <a
                href="#"
                className="text-sm font-bold leading-snug transition-colors"
                style={{
                  fontFamily: "Fraunces, Georgia, serif",
                  color: "#1a2e28",
                  lineHeight: 1.4,
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#0d6e5f")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#1a2e28")}
              >
                {item.title}
              </a>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-3 mt-6">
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
                style={{
                  backgroundColor: i === currentIndex ? "#0d6e5f" : "#cccccc",
                }}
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
