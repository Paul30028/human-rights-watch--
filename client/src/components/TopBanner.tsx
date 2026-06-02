import { useState } from "react";
import { X } from "lucide-react";

export default function TopBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      className="w-full py-2 relative"
      style={{ backgroundColor: "#005b99" }}
    >
      <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-center gap-4">
        <a
          href="#"
          className="text-white text-xs hover:underline"
          style={{ fontFamily: "Arial, sans-serif" }}
        >
          Please rush an urgent gift now to help expose human rights abuses and defend justice.
        </a>
        <a
          href="#"
          className="text-white font-bold text-xs uppercase tracking-wider px-3 py-1 flex-shrink-0 transition-colors"
          style={{
            fontFamily: "Arial, sans-serif",
            backgroundColor: "#e85c00",
            borderRadius: 0,
            letterSpacing: "0.06em",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c94f00")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#e85c00")}
        >
          DONATE NOW
        </a>
      </div>
    </div>
  );
}
