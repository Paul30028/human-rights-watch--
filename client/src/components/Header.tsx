import { useState, useRef, useEffect } from "react";
import { Search, Menu, X, ChevronDown } from "lucide-react";
import { useSearch } from "@/contexts/SearchContext";
import { useLocation } from "wouter";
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
    { label: "Countries", hasDropdown: true },
    { label: "Topics", hasDropdown: true },
    { label: "Reports", hasDropdown: false },
    { label: "Video & Photos", hasDropdown: false },
    { label: "Impact", hasDropdown: false },
    { label: "Join Us", hasDropdown: true },
    { label: "About", hasDropdown: true },
    { label: "Give Now", hasDropdown: true },
  ];

  const languages = ["العربية", "简中", "繁中", "Français", "Deutsch", "日本語", "Português", "Русский", "Español"];

  return (
    <header className="w-full sticky top-0 z-40">
      {/* Top language/search bar */}
      <div style={{ backgroundColor: "#1a3a5c" }} className="w-full">
        <div
          className="max-w-[1200px] mx-auto px-4 flex items-center justify-between"
          style={{ height: "36px" }}
        >
          {/* Language links */}
          <div className="hidden md:flex items-center gap-3 overflow-x-auto">
            {languages.map((lang) => (
              <a
                key={lang}
                href="#"
                className="text-white/60 hover:text-white transition-colors flex-shrink-0"
                style={{ fontFamily: "Arial, sans-serif", fontSize: "0.72rem" }}
              >
                {lang}
              </a>
            ))}
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors flex-shrink-0"
              style={{ fontFamily: "Arial, sans-serif", fontSize: "0.72rem" }}
            >
              More
            </a>
          </div>

          {/* Right side: English + Search */}
          <div className="flex items-center gap-3 ml-auto">
            <span
              className="text-white"
              style={{ fontFamily: "Arial, sans-serif", fontSize: "0.72rem" }}
            >
              English
            </span>
            <div className="flex items-center">
              {searchOpen ? (
                <div className="relative">
                  <form onSubmit={handleSearch} className="flex items-center bg-white overflow-hidden" style={{ borderRadius: 0 }}>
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
                      placeholder="Enter the terms you wish to search for."
                      className="px-2 py-1 text-sm text-gray-800 outline-none w-56"
                      style={{ fontFamily: "Arial, sans-serif", borderRadius: 0 }}
                    />
                    <button
                      type="submit"
                      className="px-2 text-gray-600 hover:text-gray-900 h-full"
                    >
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

      {/* Main nav bar */}
      <div style={{ backgroundColor: "#1a3a5c" }} className="w-full border-t border-white/10">
        <div
          className="max-w-[1200px] mx-auto px-4 flex items-center"
          style={{ height: "52px" }}
        >
          {/* Logo */}
          <a href="/" className="flex-shrink-0 mr-5">
            <div
              style={{
                background: "white",
                color: "#1a3a5c",
                padding: "5px 7px",
                display: "inline-block",
                fontFamily: "Arial, sans-serif",
                fontSize: "0.6rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                lineHeight: 1.35,
              }}
            >
              <div>HUMAN</div>
              <div>RIGHTS</div>
              <div>WATCH</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0 flex-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="flex items-center gap-0.5 px-2.5 py-1 text-white hover:text-yellow-300 transition-colors whitespace-nowrap"
                style={{
                  fontFamily: "Arial, sans-serif",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                }}
              >
                {item.label}
                {item.hasDropdown && <ChevronDown size={11} strokeWidth={2.5} />}
              </button>
            ))}
          </nav>

          {/* Donate button */}
          <a
            href="#"
            className="ml-auto whitespace-nowrap hidden md:block px-4 py-2 text-white font-bold text-sm uppercase tracking-wider transition-colors"
            style={{
              fontFamily: "Arial, sans-serif",
              backgroundColor: "#e85c00",
              borderRadius: 0,
              fontSize: "0.82rem",
              letterSpacing: "0.05em",
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c94f00")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#e85c00")}
          >
            DONATE NOW
          </a>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-white ml-4"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Trending bar */}
      <div style={{ backgroundColor: "#0d2d4a" }} className="w-full">
        <div
          className="max-w-[1200px] mx-auto px-4 flex items-center gap-4 overflow-x-auto"
          style={{ height: "34px" }}
        >
          <span
            className="text-white/50 flex-shrink-0"
            style={{
              fontFamily: "Arial, sans-serif",
              fontSize: "0.7rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Trending
          </span>
          {[
            "Crisis in the Middle East",
            "The Trump Administration and Human Rights",
            "Sudan",
            "Israel/Palestine",
            "Russia-Ukraine War",
          ].map((topic) => (
            <a
              key={topic}
              href="#"
              className="text-white flex-shrink-0 flex items-center gap-1 hover:text-yellow-300 transition-colors"
              style={{ fontFamily: "Arial, sans-serif", fontSize: "0.78rem" }}
            >
              {topic}
              <span className="text-white/40 text-xs">›</span>
            </a>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div style={{ backgroundColor: "#1a3a5c" }} className="lg:hidden w-full border-t border-white/10">
          <div className="px-4 py-3 flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="flex items-center justify-between text-white py-2.5 border-b border-white/10 text-left"
                style={{ fontFamily: "Arial, sans-serif", fontSize: "0.875rem", fontWeight: 600 }}
              >
                {item.label}
                {item.hasDropdown && <ChevronDown size={14} />}
              </button>
            ))}
            <a
              href="#"
              className="mt-3 text-center py-2.5 text-white font-bold text-sm uppercase tracking-wider"
              style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#e85c00", borderRadius: 0 }}
            >
              DONATE NOW
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
