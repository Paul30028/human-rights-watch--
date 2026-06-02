import { Play } from "lucide-react";

const quickTakes = [
  {
    id: 1,
    title: "Sudan: Colombians Linked to Atrocities Trained in UAE Bases",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=500&q=80",
  },
  {
    id: 2,
    title: "Risk Of Democratic Backsliding in DRC",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=500&q=80",
  },
  {
    id: 3,
    title: "Israeli Authorities' Disregard for International Law",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=500&q=80",
  },
  {
    id: 4,
    title: "Israel's National Security Minister Taunts Human Rights Activists",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=500&q=80",
  },
];

export default function QuickTakes() {
  return (
    <section className="w-full py-8" style={{ backgroundColor: "#f5f5f5", borderBottom: "1px solid #e5e5e5" }}>
      <div className="max-w-[1200px] mx-auto px-4">
        <h2
          className="text-xl font-bold pb-1.5 mb-5 inline-block"
          style={{
            fontFamily: "Arial, sans-serif",
            color: "#1a1a1a",
            borderBottom: "2px solid #005b99",
          }}
        >
          Quick Takes
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickTakes.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                />
                {/* Dark overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.8) 45%, rgba(0,0,0,0.15) 100%)",
                  }}
                />
                {/* Play button */}
                <div className="absolute top-3 left-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shadow"
                    style={{ backgroundColor: "#005b99" }}
                  >
                    <Play size={13} fill="white" className="text-white ml-0.5" />
                  </div>
                </div>
                {/* Title overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p
                    className="text-white text-xs font-bold leading-snug"
                    style={{ fontFamily: "Arial, sans-serif" }}
                  >
                    {item.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
