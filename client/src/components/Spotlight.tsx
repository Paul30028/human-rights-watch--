const spotlightMain = {
  title: "Kazakhstan: Psychiatric Detention of Activist Priest",
  date: "May 28, 2026",
  category: "News Release",
  description:
    "Kazakhstan authorities on May 25, 2026, forcibly transferred a defrocked Russian Orthodox priest, Yakov Vorontsov, to a psychiatric facility outside Almaty, Human Rights Watch said today. A Kazakhstan court on May 18 had ordered his transfer from pretrial detention, where he had been held since February on dubious drug-related criminal charges.",
  image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
};

const spotlightSide = [
  {
    id: 1,
    date: "May 28, 2026",
    category: "Feature",
    title: "Attacks on Health",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=300&q=80",
  },
  {
    id: 2,
    date: "May 28, 2026",
    category: "News Release",
    title: "Brazil: Ensure Independent Criminal Investigations in Rio State",
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=300&q=80",
  },
  {
    id: 3,
    date: "May 27, 2026",
    category: "Dispatches",
    title: "What Rights Observers Are Watching in Armenia's Elections",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=300&q=80",
  },
  {
    id: 4,
    date: "May 27, 2026",
    category: "Dispatches",
    title: "US Court Rules to Protect Immigrant Domestic Violence Survivors",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=300&q=80",
  },
];

export default function Spotlight() {
  return (
    <section className="w-full py-8" style={{ backgroundColor: "white", borderBottom: "1px solid #e5e5e5" }}>
      <div className="max-w-[1200px] mx-auto px-4">
        <h2
          className="text-xl font-bold pb-1.5 mb-5 inline-block"
          style={{
            fontFamily: "Arial, sans-serif",
            color: "#1a1a1a",
            borderBottom: "2px solid #005b99",
          }}
        >
          Spotlight
        </h2>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Main spotlight item */}
          <div className="md:w-[55%]">
            <a href="#" className="block overflow-hidden mb-3 group">
              <img
                src={spotlightMain.image}
                alt={spotlightMain.title}
                className="w-full object-cover group-hover:opacity-95 transition-opacity"
                style={{ aspectRatio: "16/9" }}
              />
            </a>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs"
                style={{ fontFamily: "Arial, sans-serif", color: "#888" }}
              >
                {spotlightMain.date}
              </span>
              <span style={{ color: "#ccc" }}>|</span>
              <span
                className="text-xs font-bold"
                style={{ fontFamily: "Arial, sans-serif", color: "#005b99" }}
              >
                {spotlightMain.category}
              </span>
            </div>
            <h3
              className="text-2xl font-bold mb-3 leading-tight"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif", color: "#1a1a1a" }}
            >
              <a
                href="#"
                className="hover:text-blue-800 transition-colors"
              >
                {spotlightMain.title}
              </a>
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ fontFamily: "Arial, sans-serif", color: "#444", lineHeight: 1.65 }}
            >
              {spotlightMain.description}
            </p>
          </div>

          {/* Side items */}
          <div className="md:w-[45%] flex flex-col">
            {spotlightSide.map((item, idx) => (
              <div
                key={item.id}
                className="flex gap-3 py-3"
                style={{ borderBottom: idx < spotlightSide.length - 1 ? "1px solid #e5e5e5" : "none" }}
              >
                <a href="#" className="flex-shrink-0 overflow-hidden" style={{ width: "96px", height: "64px" }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                  />
                </a>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span
                      className="text-xs"
                      style={{ fontFamily: "Arial, sans-serif", color: "#888" }}
                    >
                      {item.date}
                    </span>
                    <span style={{ color: "#ddd", fontSize: "10px" }}>|</span>
                    <span
                      className="text-xs font-bold"
                      style={{ fontFamily: "Arial, sans-serif", color: "#005b99" }}
                    >
                      {item.category}
                    </span>
                  </div>
                  <a
                    href="#"
                    className="text-sm font-bold leading-snug hover:text-blue-800 transition-colors"
                    style={{ fontFamily: "Georgia, 'Times New Roman', serif", color: "#1a1a1a", lineHeight: 1.4 }}
                  >
                    {item.title}
                  </a>
                </div>
              </div>
            ))}
            <div className="pt-3">
              <a
                href="#"
                className="text-sm font-bold flex items-center gap-1 hover:underline"
                style={{ fontFamily: "Arial, sans-serif", color: "#005b99" }}
              >
                See more <span>›</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
