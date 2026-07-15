import { useSearch } from "@/contexts/SearchContext";
import { Search, TrendingUp } from "lucide-react";
import { useMemo } from "react";

interface SearchSuggestionsProps {
  isOpen: boolean;
  query: string;
  onSelectSuggestion: (suggestion: string) => void;
  onClose: () => void;
}

const POPULAR_SEARCHES = [
  "Rescue",
  "Adoption",
  "Cats",
  "Dogs",
  "Donate",
  "Flood",
  "Spay",
  "Foster",
];

export default function SearchSuggestions({
  isOpen,
  query,
  onSelectSuggestion,
  onClose,
}: SearchSuggestionsProps) {
  const { allNews } = useSearch();

  const suggestions = useMemo(() => {
    if (!query.trim()) {
      return {
        popular: POPULAR_SEARCHES.slice(0, 5),
        titles: [],
      };
    }

    const queryLower = query.toLowerCase();

    const matchedTitles = allNews
      .filter((news) => news.title.toLowerCase().includes(queryLower))
      .slice(0, 5)
      .map((news) => news.title);

    const matchedPopular = POPULAR_SEARCHES.filter((search) =>
      search.toLowerCase().includes(queryLower)
    ).slice(0, 3);

    return {
      popular: matchedPopular,
      titles: matchedTitles,
    };
  }, [query, allNews]);

  if (!isOpen) {
    return null;
  }

  const hasResults = suggestions.popular.length > 0 || suggestions.titles.length > 0;

  return (
    <div
      className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 shadow-lg z-50 max-h-96 overflow-y-auto"
      style={{ borderRadius: "8px" }}
      onMouseLeave={onClose}
    >
      {hasResults ? (
        <div>
          {suggestions.popular.length > 0 && (
            <div className="border-b border-gray-200">
              <div className="px-3 py-2">
                <div className="flex items-center gap-1.5 mb-2">
                  <TrendingUp size={13} style={{ color: "#888" }} />
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#888" }}
                  >
                    Popular Searches
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  {suggestions.popular.map((search, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onSelectSuggestion(search);
                        onClose();
                      }}
                      className="flex items-center gap-2 px-2 py-1.5 text-left hover:bg-emerald-50 transition-colors w-full"
                      style={{ borderRadius: "4px" }}
                    >
                      <Search size={13} style={{ color: "#0d6e5f" }} />
                      <span
                        className="text-sm"
                        style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#333" }}
                      >
                        {search}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {suggestions.titles.length > 0 && (
            <div>
              <div className="px-3 py-2">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#888" }}
                >
                  Stories
                </span>
                <div className="flex flex-col gap-1 mt-2">
                  {suggestions.titles.map((title, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onSelectSuggestion(title);
                        onClose();
                      }}
                      className="flex items-start gap-2 px-2 py-1.5 text-left hover:bg-emerald-50 transition-colors w-full"
                      style={{ borderRadius: "4px" }}
                    >
                      <div
                        className="text-xs font-bold flex-shrink-0 mt-0.5"
                        style={{ color: "#0d6e5f" }}
                      >
                        ◆
                      </div>
                      <span
                        className="text-sm leading-snug flex-1"
                        style={{
                          fontFamily: "Fraunces, Georgia, serif",
                          color: "#333",
                        }}
                      >
                        {title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="px-3 py-4 text-center">
          <p
            className="text-sm"
            style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#999" }}
          >
            No suggestions found
          </p>
        </div>
      )}
    </div>
  );
}
