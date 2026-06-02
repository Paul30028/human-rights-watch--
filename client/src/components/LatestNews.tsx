import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const newsItems = [
  {
    id: 1,
    title: "Sudan: Colombians Linked to Atrocities Trained in UAE Bases",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&q=80",
  },
  {
    id: 2,
    title: "Bahrain: Migrant Workers, Harmed by Conflict, Get No Aid",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&q=80",
  },
  {
    id: 3,
    title: "Egypt: Barriers to Work for People with Disabilities",
    image: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=400&q=80",
  },
  {
    id: 4,
    title: "Trump Administration's 'Anti-Weaponization Fund' Weaponizes Redress",
    image: "https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=400&q=80",
  },
  {
    id: 5,
    title: "China: No Justice for Tiananmen Massacre 37 Years On",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&q=80",
  },
  {
    id: 6,
    title: "Outspoken Critic of Mali's Junta Still Missing a Month On",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400&q=80",
  },
  {
    id: 7,
    title: "South Korean Same-Sex Couple Seeks Marriage Benefit",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80",
  },
  {
    id: 8,
    title: "Russia: LGBT Rights Groups Further Criminalized",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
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
    <section className="w-full py-8" style={{ backgroundColor: "white", borderBottom: "1px solid #e5e5e5" }}>
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Section header */}
        <div className="flex items-center justify-between mb-5">
          <h2
            className="text-xl font-bold pb-1.5"
            style={{
              fontFamily: "Arial, sans-serif",
              color: "#1a1a1a",
              borderBottom: "2px solid #005b99",
            }}
          >
            Latest News
          </h2>
          <a
            href="#"
            className="text-sm font-bold flex items-center gap-1 hover:underline"
            style={{ fontFamily: "Arial, sans-serif", color: "#005b99" }}
          >
            More news <span>›</span>
          </a>
        </div>

        {/* News cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {visibleItems.map((item) => (
            <div key={item.id} className="flex flex-col group">
              <a href="#" className="block overflow-hidden mb-2 flex-shrink-0">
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
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#1a1a1a",
                  lineHeight: 1.4,
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#005b99")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#1a1a1a")}
              >
                {item.title}
              </a>
            </div>
          ))}
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className="w-8 h-8 flex items-center justify-center border border-gray-300 bg-white hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderRadius: 0 }}
          >
            <ChevronLeft size={15} />
          </button>

          {/* Dots */}
          <div className="flex gap-1.5">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className="w-2 h-2 rounded-full transition-colors"
                style={{
                  backgroundColor: i === currentIndex ? "#005b99" : "#cccccc",
                }}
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
