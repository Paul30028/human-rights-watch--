import { Twitter, Facebook, Youtube, Instagram, Linkedin, PawPrint } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email.");
      return;
    }
    toast.success("Thanks for joining PawHope updates!");
    setEmail("");
  };

  return (
    <footer style={{ backgroundColor: "#1a2e28" }} className="w-full">
      <div style={{ backgroundColor: "#243d35" }} className="w-full py-8 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h3
              className="text-white font-bold"
              style={{ fontFamily: "DM Sans, Arial, sans-serif", fontSize: "0.95rem" }}
            >
              Get rescue updates from around the world
            </h3>
            <form onSubmit={handleSignup} className="flex items-stretch">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter an email address"
                className="px-3 py-2 text-sm text-gray-800 outline-none"
                style={{ fontFamily: "DM Sans, Arial, sans-serif", borderRadius: "8px 0 0 8px", width: "220px" }}
              />
              <button
                type="submit"
                className="px-4 py-2 text-sm font-bold text-white transition-colors"
                style={{
                  fontFamily: "DM Sans, Arial, sans-serif",
                  backgroundColor: "#0d6e5f",
                  borderRadius: "0 8px 8px 0",
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#0a564a")}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#0d6e5f")}
              >
                Sign Up
              </button>
            </form>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex flex-col gap-2">
              <span
                className="text-white font-bold text-sm"
                style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
              >
                Connect With Us
              </span>
              <div className="flex items-center gap-3">
                <a href="#" className="text-white/60 hover:text-white transition-colors" aria-label="Twitter">
                  <Twitter size={17} />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors" aria-label="Facebook">
                  <Facebook size={17} />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors" aria-label="YouTube">
                  <Youtube size={17} />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors" aria-label="Instagram">
                  <Instagram size={17} />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors" aria-label="LinkedIn">
                  <Linkedin size={17} />
                </a>
              </div>
            </div>

            <Link href="/">
              <a
                className="flex items-center gap-2 text-white font-bold px-3 py-2.5"
                style={{
                  fontFamily: "Fraunces, Georgia, serif",
                  backgroundColor: "#0d6e5f",
                  borderRadius: "10px",
                }}
              >
                <PawPrint size={18} />
                <span style={{ fontSize: "0.85rem" }}>PawHope</span>
              </a>
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full py-5">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap items-center">
              {["Contact Us", "Privacy Policy", "Terms", "Financials", "Press", "Safeguarding", "Site Map"].map(
                (link, i, arr) => (
                  <span key={link} className="flex items-center">
                    <a
                      href="#"
                      className="text-white/55 hover:text-white text-xs transition-colors"
                      style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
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
              style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
            >
              © 2026 PawHope Global
            </span>
          </div>
          <div className="space-y-1">
            <p
              className="text-white/35 text-xs"
              style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
            >
              PawHope Global | International pet rescue & care network | Donations accepted worldwide
            </p>
            <p
              className="text-white/35 text-xs"
              style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
            >
              Registered nonprofit mission: rescue, rehabilitate, and rehome animals in need. Connect Stripe or PayPal for live payments.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
