import { Play } from "lucide-react";

const featuredVideo = {
  title: "European Union Fails to Control Surveillance Exports",
  duration: "01:44",
  image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
};

const moreVideos = [
  {
    id: 1,
    title: "European Union Fails to Control Surveillance Exports",
    duration: "01:44",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&q=80",
  },
  {
    id: 2,
    title: "None Can Run Away: War crimes and crimes against humanity in Burkina Faso",
    duration: "04:47",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=200&q=80",
  },
  {
    id: 3,
    title: "Russia's Full Range of Violations and Abuses in Ukraine Demand Accountability",
    duration: "01:34",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=200&q=80",
  },
  {
    id: 4,
    title: "From Education to Employment: Ending Structural Discrimination Against Persons with Albinism",
    duration: "02:05",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=200&q=80",
  },
  {
    id: 5,
    title: "Breaking the Authoritarian Wave: A Generational Challenge for Human Rights",
    duration: "04:29",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=200&q=80",
  },
];

export default function Videos() {
  return (
    <section className="w-full py-8" style={{ backgroundColor: "white", borderBottom: "1px solid #e5e5e5" }}>
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2
            className="text-xl font-bold pb-1.5 inline-block"
            style={{
              fontFamily: "Arial, sans-serif",
              color: "#1a1a1a",
              borderBottom: "2px solid #005b99",
            }}
          >
            Videos
          </h2>
          <a
            href="#"
            className="text-sm font-bold flex items-center gap-1 hover:underline"
            style={{ fontFamily: "Arial, sans-serif", color: "#005b99" }}
          >
            Watch more <span>›</span>
          </a>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Featured video */}
          <div className="md:w-[55%]">
            <div className="relative group cursor-pointer overflow-hidden" style={{ aspectRatio: "16/9" }}>
              <img
                src={featuredVideo.image}
                alt={featuredVideo.title}
                className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
              />
              {/* Dark overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.75) 35%, rgba(0,0,0,0.15) 100%)",
                }}
              />
              {/* HRW logo */}
              <div
                className="absolute top-4 left-4 text-white font-bold leading-tight px-2 py-1.5"
                style={{
                  fontFamily: "Arial, sans-serif",
                  backgroundColor: "#1a3a5c",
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
              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg"
                  style={{ backgroundColor: "rgba(0, 91, 153, 0.92)" }}
                >
                  <Play size={22} fill="white" className="text-white ml-1" />
                </div>
              </div>
              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p
                  className="text-white font-bold text-sm"
                  style={{ fontFamily: "Arial, sans-serif" }}
                >
                  {featuredVideo.title}
                </p>
              </div>
            </div>
          </div>

          {/* More videos list */}
          <div className="md:w-[45%]">
            <p
              className="text-xs font-bold uppercase tracking-wider mb-3"
              style={{ fontFamily: "Arial, sans-serif", color: "#888", letterSpacing: "0.08em" }}
            >
              More videos
            </p>
            <div className="flex flex-col">
              {moreVideos.map((video, idx) => (
                <div
                  key={video.id}
                  className="flex items-center gap-3 py-3 group cursor-pointer"
                  style={{ borderBottom: idx < moreVideos.length - 1 ? "1px solid #e5e5e5" : "none" }}
                >
                  <div className="relative flex-shrink-0 overflow-hidden" style={{ width: "64px", height: "40px" }}>
                    <img
                      src={video.image}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: "rgba(0,0,0,0.3)" }}>
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "#005b99" }}
                      >
                        <Play size={8} fill="white" className="text-white ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-xs font-bold leading-snug group-hover:text-blue-800 transition-colors line-clamp-2"
                      style={{ fontFamily: "Arial, sans-serif", color: "#1a1a1a" }}
                    >
                      {video.title}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ fontFamily: "Arial, sans-serif", color: "#888" }}
                    >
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
