import { useSearch } from "@/contexts/SearchContext";
import { Clock, X } from "lucide-react";
import { useLocation } from "wouter";

interface SearchHistoryDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectHistory: (query: string) => void;
}

export default function SearchHistoryDropdown({
  isOpen,
  onClose,
  onSelectHistory,
}: SearchHistoryDropdownProps) {
  const { searchHistory, removeFromHistory, clearHistory } = useSearch();
  const [, navigate] = useLocation();

  if (!isOpen || searchHistory.length === 0) {
    return null;
  }

  const handleSelect = (query: string) => {
    onSelectHistory(query);
    navigate("/search");
    onClose();
  };

  const handleRemove = (e: React.MouseEvent, query: string) => {
    e.stopPropagation();
    removeFromHistory(query);
  };

  return (
    <div
      className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 shadow-lg z-50"
      style={{ borderRadius: 0 }}
      onMouseLeave={onClose}
    >
      <div className="p-3">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Clock size={14} style={{ color: "#888" }} />
            <span
              className="text-xs font-bold uppercase tracking-wider"
              style={{ fontFamily: "Arial, sans-serif", color: "#888" }}
            >
              Recent Searches
            </span>
          </div>
          <button
            onClick={clearHistory}
            className="text-xs text-blue-600 hover:text-blue-800 transition-colors"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            Clear All
          </button>
        </div>

        {/* History items */}
        <div className="flex flex-col gap-1">
          {searchHistory.map((query, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(query)}
              className="flex items-center justify-between gap-2 px-3 py-2 text-left hover:bg-gray-100 transition-colors group"
              style={{ borderRadius: 0 }}
            >
              <span
                className="text-sm flex-1 truncate"
                style={{ fontFamily: "Arial, sans-serif", color: "#333" }}
              >
                {query}
              </span>
              <button
                onClick={(e) => handleRemove(e, query)}
                className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
              >
                <X size={14} />
              </button>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
