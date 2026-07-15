import { Play, PawPrint } from "lucide-react";

const featuredVideo = {
  title: "Rescue Day: Inside a Flood Response Team",
  duration: "03:12",
  image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
};

const moreVideos = [
  {
    id: 1,
    title: "Rescue Day: Inside a Flood Response Team",
    duration: "03:12",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&q=80",
  },
  {
    id: 2,
    title: "From Cage to Couch: Foster Care That Works",
    duration: "04:05",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=200&q=80",
  },
  {
    id: 3,
    title: "How a $50 Gift Funds Emergency Surgery",
    duration: "01:48",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=200&q=80",
  },
  {
    id: 4,
    title: "Street Cat Clinic: One Day, Hundreds Helped",
    duration: "02:30",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&q=80",
  },
  {
    id: 5,
    title: "Meet the Volunteers Keeping Shelters Open",
    duration: "05:10",
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=200&q=80",
  },
];

export default function Videos() {
  return (
    <section className="w-full py-8" style={{ backgroundColor: "white", borderBottom: "1px solid #e8e2d9" }}>
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <h2
            className="text-xl font-bold pb-1.5 inline-block"
            style={{
              fontFamily: "DM Sans, Arial, sans-serif",
              color: "#1a2e28",
              borderBottom: "2px solid #0d6e5f",
            }}
          >
            Rescue Videos
          </h2>
          <a
            href="#"
            className="text-sm font-bold flex items-center gap-1 hover:underline"
            style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#0d6e5f" }}
          >
            Watch more <span>›</span>
          </a>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-[55%]">
            <div
              className="relative group cursor-pointer overflow-hidden"
              style={{ aspectRatio: "16/9", borderRadius: "10px" }}
            >
              <img
                src={featuredVideo.image}
                alt={featuredVideo.title}
                className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.75) 35%, rgba(0,0,0,0.15) 100%)",
                }}
              />
              <div
                className="absolute top-4 left-4 flex items-center gap-1 text-white font-bold px-2 py-1.5"
                style={{
                  fontFamily: "DM Sans, Arial, sans-serif",
                  backgroundColor: "#0f4c3a",
                  borderRadius: "6px",
                  fontSize: "0.7rem",
                }}
              >
                <PawPrint size={12} />
                PawHope
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg"
                  style={{ backgroundColor: "rgba(13, 110, 95, 0.92)" }}
                >
                  <Play size={22} fill="white" className="text-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-bold text-sm" style={{ fontFamily: "DM Sans, Arial, sans-serif" }}>
                  {featuredVideo.title}
                </p>
              </div>
            </div>
          </div>

          <div className="md:w-[45%]">
            <p
              className="text-xs font-bold uppercase tracking-wider mb-3"
              style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#888", letterSpacing: "0.08em" }}
            >
              More videos
            </p>
            <div className="flex flex-col">
              {moreVideos.map((video, idx) => (
                <div
                  key={video.id}
                  className="flex items-center gap-3 py-3 group cursor-pointer"
                  style={{ borderBottom: idx < moreVideos.length - 1 ? "1px solid #e8e2d9" : "none" }}
                >
                  <div
                    className="relative flex-shrink-0 overflow-hidden"
                    style={{ width: "64px", height: "40px", borderRadius: "4px" }}
                  >
                    <img src={video.image} alt={video.title} className="w-full h-full object-cover" />
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ backgroundColor: "rgba(0,0,0,0.3)" }}
                    >
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "#0d6e5f" }}
                      >
                        <Play size={8} fill="white" className="text-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-xs font-bold leading-snug group-hover:text-emerald-800 transition-colors line-clamp-2"
                      style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#1a2e28" }}
                    >
                      {video.title}
                    </p>
                    <p className="text-xs mt-0.5" style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#888" }}>
                      {video.duration}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
