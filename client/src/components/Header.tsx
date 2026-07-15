import { useState, useRef, useEffect } from "react";
import { Search, Menu, X, ChevronDown, PawPrint } from "lucide-react";
import { useSearch } from "@/contexts/SearchContext";
import { useLocation, Link } from "wouter";
import SearchHistoryDropdown from "./SearchHistoryDropdown";
import SearchSuggestions from "./SearchSuggestions";

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState("");
  const [showHistory, setShowHistory] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { setSearchQuery, addToHistory } = useSearch();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearchQuery.trim()) {
      addToHistory(localSearchQuery);
      setSearchQuery(localSearchQuery);
      navigate("/search");
      setSearchOpen(false);
      setShowHistory(false);
      setShowSuggestions(false);
    }
  };

  const handleHistorySelect = (query: string) => {
    addToHistory(query);
    setSearchQuery(query);
  };

  const handleSuggestionSelect = (suggestion: string) => {
    setLocalSearchQuery(suggestion);
    addToHistory(suggestion);
    setSearchQuery(suggestion);
    navigate("/search");
    setSearchOpen(false);
    setShowSuggestions(false);
  };

  const navItems = [
    { label: "Rescue", href: "/#rescue" },
    { label: "Adopt", href: "/#adopt" },
    { label: "Stories", href: "/#stories" },
    { label: "Impact", href: "/#impact" },
    { label: "Programs", href: "/#programs" },
    { label: "Volunteer", href: "#" },
    { label: "About", href: "#" },
    { label: "Donate", href: "/donate" },
  ];

  const languages = ["العربية", "简中", "繁中", "Français", "Deutsch", "日本語", "Português", "Русский", "Español"];

  return (
    <header className="w-full sticky top-0 z-40">
      <div style={{ backgroundColor: "#0f4c3a" }} className="w-full">
        <div
          className="max-w-[1200px] mx-auto px-4 flex items-center justify-between"
          style={{ height: "36px" }}
        >
          <div className="hidden md:flex items-center gap-3 overflow-x-auto">
            {languages.map((lang) => (
              <a
                key={lang}
                href="#"
                className="text-white/60 hover:text-white transition-colors flex-shrink-0"
                style={{ fontFamily: "DM Sans, Arial, sans-serif", fontSize: "0.72rem" }}
              >
                {lang}
              </a>
            ))}
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors flex-shrink-0"
              style={{ fontFamily: "DM Sans, Arial, sans-serif", fontSize: "0.72rem" }}
            >
              More
            </a>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <span
              className="text-white"
              style={{ fontFamily: "DM Sans, Arial, sans-serif", fontSize: "0.72rem" }}
            >
              English
            </span>
            <div className="flex items-center">
              {searchOpen ? (
                <div className="relative">
                  <form
                    onSubmit={handleSearch}
                    className="flex items-center bg-white overflow-hidden"
                    style={{ borderRadius: "6px" }}
                  >
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={localSearchQuery}
                      onChange={(e) => {
                        setLocalSearchQuery(e.target.value);
                        setShowSuggestions(true);
                        setShowHistory(false);
                      }}
                      onFocus={() => {
                        if (!localSearchQuery) {
                          setShowHistory(true);
                        } else {
                          setShowSuggestions(true);
                        }
                      }}
                      placeholder="Search rescues, pets, stories…"
                      className="px-2 py-1 text-sm text-gray-800 outline-none w-56"
                      style={{ fontFamily: "DM Sans, Arial, sans-serif", borderRadius: 0 }}
                    />
                    <button type="submit" className="px-2 text-gray-600 hover:text-gray-900 h-full">
                      <Search size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setShowHistory(false);
                        setShowSuggestions(false);
                      }}
                      className="px-2 text-gray-600 hover:text-gray-900 h-full"
                    >
                      <X size={13} />
                    </button>
                  </form>
                  <SearchHistoryDropdown
                    isOpen={showHistory && !localSearchQuery}
                    onClose={() => setShowHistory(false)}
                    onSelectHistory={handleHistorySelect}
                  />
                  <SearchSuggestions
                    isOpen={showSuggestions && localSearchQuery.length > 0}
                    query={localSearchQuery}
                    onSelectSuggestion={handleSuggestionSelect}
                    onClose={() => setShowSuggestions(false)}
                  />
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="text-white/70 hover:text-white transition-colors p-1"
                >
                  <Search size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: "#0f4c3a" }} className="w-full border-t border-white/10">
        <div
          className="max-w-[1200px] mx-auto px-4 flex items-center"
          style={{ height: "56px" }}
        >
          <Link href="/">
            <a className="flex-shrink-0 mr-5 flex items-center gap-2">
              <div
                className="flex items-center justify-center"
                style={{
                  background: "#e85c00",
                  color: "white",
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                }}
              >
                <PawPrint size={20} />
              </div>
              <div
                style={{
                  color: "white",
                  fontFamily: "Fraunces, Georgia, serif",
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  lineHeight: 1.15,
                }}
              >
                <div>PawHope</div>
                <div style={{ fontSize: "0.65rem", fontFamily: "DM Sans, Arial, sans-serif", fontWeight: 500, letterSpacing: "0.12em", opacity: 0.85 }}>
                  GLOBAL
                </div>
              </div>
            </a>
          </Link>

          <nav className="hidden lg:flex items-center gap-0 flex-1">
            {navItems.map((item) =>
              item.href.startsWith("/") ? (
                <Link key={item.label} href={item.href}>
                  <a
                    className="flex items-center gap-0.5 px-2.5 py-1 text-white hover:text-amber-200 transition-colors whitespace-nowrap"
                    style={{
                      fontFamily: "DM Sans, Arial, sans-serif",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {item.label}
                  </a>
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-0.5 px-2.5 py-1 text-white hover:text-amber-200 transition-colors whitespace-nowrap"
                  style={{
                    fontFamily: "DM Sans, Arial, sans-serif",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  {item.label}
                  {item.label === "Programs" && <ChevronDown size={11} strokeWidth={2.5} />}
                </a>
              )
            )}
          </nav>

          <Link href="/donate">
            <a
              className="ml-auto whitespace-nowrap hidden md:block px-4 py-2 text-white font-bold text-sm uppercase tracking-wider transition-colors"
              style={{
                fontFamily: "DM Sans, Arial, sans-serif",
                backgroundColor: "#e85c00",
                borderRadius: "8px",
                fontSize: "0.82rem",
                letterSpacing: "0.05em",
              }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c94f00")}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#e85c00")}
            >
              DONATE NOW
            </a>
          </Link>

          <button
            className="lg:hidden text-white ml-4"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div style={{ backgroundColor: "#0a3d2e" }} className="w-full">
        <div
          className="max-w-[1200px] mx-auto px-4 flex items-center gap-4 overflow-x-auto"
          style={{ height: "34px" }}
        >
          <span
            className="text-white/50 flex-shrink-0"
            style={{
              fontFamily: "DM Sans, Arial, sans-serif",
              fontSize: "0.7rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Trending
          </span>
          {[
            "Emergency Flood Rescues",
            "Puppy Mill Shutdown",
            "Global Spay/Neuter Drive",
            "Senior Cat Sanctuary",
            "Street Dogs of Asia",
          ].map((topic) => (
            <a
              key={topic}
              href="#"
              className="text-white flex-shrink-0 flex items-center gap-1 hover:text-amber-200 transition-colors"
              style={{ fontFamily: "DM Sans, Arial, sans-serif", fontSize: "0.78rem" }}
            >
              {topic}
              <span className="text-white/40 text-xs">›</span>
            </a>
          ))}
        </div>
      </div>

      {mobileMenuOpen && (
        <div style={{ backgroundColor: "#0f4c3a" }} className="lg:hidden w-full border-t border-white/10">
          <div className="px-4 py-3 flex flex-col gap-1">
            {navItems.map((item) =>
              item.href.startsWith("/") ? (
                <Link key={item.label} href={item.href}>
                  <a
                    className="flex items-center justify-between text-white py-2.5 border-b border-white/10 text-left"
                    style={{ fontFamily: "DM Sans, Arial, sans-serif", fontSize: "0.875rem", fontWeight: 600 }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between text-white py-2.5 border-b border-white/10 text-left"
                  style={{ fontFamily: "DM Sans, Arial, sans-serif", fontSize: "0.875rem", fontWeight: 600 }}
                >
                  {item.label}
                </a>
              )
            )}
            <Link href="/donate">
              <a
                className="mt-3 text-center py-2.5 text-white font-bold text-sm uppercase tracking-wider block"
                style={{ fontFamily: "DM Sans, Arial, sans-serif", backgroundColor: "#e85c00", borderRadius: "8px" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                DONATE NOW
              </a>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
