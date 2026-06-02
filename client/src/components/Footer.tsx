import { Twitter, Facebook, Youtube, Instagram, Linkedin } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer style={{ backgroundColor: "#1a1a1a" }} className="w-full">
      {/* Newsletter + Social */}
      <div style={{ backgroundColor: "#222222" }} className="w-full py-8 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Newsletter */}
          <div className="flex flex-col gap-3">
            <h3
              className="text-white font-bold"
              style={{ fontFamily: "Arial, sans-serif", fontSize: "0.95rem" }}
            >
              Get Updates On Rights Issues Worldwide
            </h3>
            <div className="flex items-stretch">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter an email address"
                className="px-3 py-2 text-sm text-gray-800 outline-none"
                style={{ fontFamily: "Arial, sans-serif", borderRadius: 0, width: "220px" }}
              />
              <button
                className="px-4 py-2 text-sm font-bold text-white transition-colors"
                style={{
                  fontFamily: "Arial, sans-serif",
                  backgroundColor: "#005b99",
                  borderRadius: 0,
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#003d6b")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#005b99")}
              >
                Sign Up
              </button>
            </div>
          </div>

          {/* Social + Logo */}
          <div className="flex items-center gap-8">
            <div className="flex flex-col gap-2">
              <span
                className="text-white font-bold text-sm"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                Connect With Us
              </span>
              <div className="flex items-center gap-3">
                {/* Bluesky */}
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.204-.659-.299-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8z"/>
                  </svg>
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  <Twitter size={17} />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  <Facebook size={17} />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  <Youtube size={17} />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  <Instagram size={17} />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  <Linkedin size={17} />
                </a>
                {/* TikTok */}
                <a href="#" className="text-white/60 hover:text-white transition-colors">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* HRW Logo */}
            <div
              className="text-white font-bold leading-none px-3 py-2.5"
              style={{
                fontFamily: "Arial, sans-serif",
                fontSize: "0.6rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                lineHeight: 1.35,
                backgroundColor: "#005b99",
              }}
            >
              <div>HUMAN</div>
              <div>RIGHTS</div>
              <div>WATCH</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom links */}
      <div className="w-full py-5">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap items-center">
              {["Contact Us", "Corrections", "Privacy Policy", "Permissions", "Site Map", "Child Safeguarding", "Text Version"].map(
                (link, i, arr) => (
                  <span key={link} className="flex items-center">
                    <a
                      href="#"
                      className="text-white/55 hover:text-white text-xs transition-colors"
                      style={{ fontFamily: "Arial, sans-serif" }}
                    >
                      {link}
                    </a>
                    {i < arr.length - 1 && (
                      <span className="text-white/25 mx-2 text-xs">|</span>
                    )}
                  </span>
                )
              )}
            </div>
            <span
              className="text-white/45 text-xs"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              © 2026 Human Rights Watch
            </span>
          </div>
          <div className="space-y-1">
            <p
              className="text-white/35 text-xs"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              Human Rights Watch | 350 Fifth Avenue, 34th Floor | New York, NY 10118-3299 USA | t 1.212.290.4700
            </p>
            <p
              className="text-white/35 text-xs"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              Human Rights Watch is a 501(C)(3) nonprofit registered in the US under EIN: 13-2875808
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
