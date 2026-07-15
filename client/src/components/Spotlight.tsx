const spotlightMain = {
  title: "Meet Luna: From the streets to a forever home",
  date: "June 10, 2026",
  category: "Success Story",
  description:
    "Luna was found injured and alone after a flood destroyed her neighborhood. With emergency surgery funded by donors and weeks of foster care, she is now healthy, vaccinated, and adopted by a family in Portugal. Stories like Luna's are possible because supporters give from every corner of the world.",
  image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&q=80",
};

const spotlightSide = [
  {
    id: 1,
    date: "June 8, 2026",
    category: "Program",
    title: "Free Spay/Neuter Week in Nairobi",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&q=80",
  },
  {
    id: 2,
    date: "June 5, 2026",
    category: "Rescue",
    title: "Brazil Team Pulls 60 Dogs from Abandoned Kennel",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&q=80",
  },
  {
    id: 3,
    date: "June 2, 2026",
    category: "Update",
    title: "What Donors Funded This Spring",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=300&q=80",
  },
  {
    id: 4,
    date: "May 28, 2026",
    category: "Education",
    title: "Teaching Kids Responsible Pet Care",
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=300&q=80",
  },
];

export default function Spotlight() {
  return (
    <section
      id="rescue"
      className="w-full py-8"
      style={{ backgroundColor: "white", borderBottom: "1px solid #e8e2d9" }}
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
          Spotlight
        </h2>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-[55%]">
            <a href="#" className="block overflow-hidden mb-3 group" style={{ borderRadius: "10px" }}>
              <img
                src={spotlightMain.image}
                alt={spotlightMain.title}
                className="w-full object-cover group-hover:opacity-95 transition-opacity"
                style={{ aspectRatio: "16/9" }}
              />
            </a>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs" style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#888" }}>
                {spotlightMain.date}
              </span>
              <span style={{ color: "#ccc" }}>|</span>
              <span
                className="text-xs font-bold"
                style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#0d6e5f" }}
              >
                {spotlightMain.category}
              </span>
            </div>
            <h3
              className="text-2xl font-bold mb-3 leading-tight"
              style={{ fontFamily: "Fraunces, Georgia, serif", color: "#1a2e28" }}
            >
              <a href="#" className="hover:text-emerald-800 transition-colors">
                {spotlightMain.title}
              </a>
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#444", lineHeight: 1.65 }}
            >
              {spotlightMain.description}
            </p>
          </div>

          <div className="md:w-[45%] flex flex-col">
            {spotlightSide.map((item, idx) => (
              <div
                key={item.id}
                className="flex gap-3 py-3"
                style={{ borderBottom: idx < spotlightSide.length - 1 ? "1px solid #e8e2d9" : "none" }}
              >
                <a
                  href="#"
                  className="flex-shrink-0 overflow-hidden"
                  style={{ width: "96px", height: "64px", borderRadius: "6px" }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                  />
                </a>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-xs" style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#888" }}>
                      {item.date}
                    </span>
                    <span style={{ color: "#ddd", fontSize: "10px" }}>|</span>
                    <span
                      className="text-xs font-bold"
                      style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#0d6e5f" }}
                    >
                      {item.category}
                    </span>
                  </div>
                  <a
                    href="#"
                    className="text-sm font-bold leading-snug hover:text-emerald-800 transition-colors"
                    style={{ fontFamily: "Fraunces, Georgia, serif", color: "#1a2e28", lineHeight: 1.4 }}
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
                style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#0d6e5f" }}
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
