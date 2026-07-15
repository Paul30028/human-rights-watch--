import { Play } from "lucide-react";

const quickTakes = [
  {
    id: 1,
    title: "Why monthly gifts keep rescue teams funded year-round",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500&q=80",
  },
  {
    id: 2,
    title: "3 myths about adopting senior pets",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=500&q=80",
  },
  {
    id: 3,
    title: "How global donors helped after the coastal floods",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500&q=80",
  },
  {
    id: 4,
    title: "Volunteer spotlight: night feeders in the city",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&q=80",
  },
];

export default function QuickTakes() {
  return (
    <section
      id="adopt"
      className="w-full py-8"
      style={{ backgroundColor: "#f7f5f1", borderBottom: "1px solid #e8e2d9" }}
    >
      <div className="max-w-[1200px] mx-auto px-4">
        <h2
          className="text-xl font-bold pb-1.5 mb-5 inline-block"
          style={{
            fontFamily: "DM Sans, Arial, sans-serif",
            color: "#1a2e28",
            borderBottom: "2px solid #0d6e5f",
          }}
        >
          Quick Takes
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickTakes.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden" style={{ aspectRatio: "16/9", borderRadius: "8px" }}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.8) 45%, rgba(0,0,0,0.15) 100%)",
                  }}
                />
                <div className="absolute top-3 left-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shadow"
                    style={{ backgroundColor: "#0d6e5f" }}
                  >
                    <Play size={13} fill="white" className="text-white ml-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p
                    className="text-white text-xs font-bold leading-snug"
                    style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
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
