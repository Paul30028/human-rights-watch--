import { useSearch } from "@/contexts/SearchContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TopBanner from "@/components/TopBanner";
import HighlightedText from "@/components/HighlightedText";
import { getExcerpt } from "@/lib/highlightKeyword";

const ITEMS_PER_PAGE = 12;

export default function SearchResults() {
  const { searchQuery, filteredNews } = useSearch();
  const [currentPage, setCurrentPage] = useState(0);

  const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);
  const startIdx = currentPage * ITEMS_PER_PAGE;
  const paginatedNews = filteredNews.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#f5f5f5" }}>
      <TopBanner />
      <Header />
      <main className="flex-1">
        <div className="max-w-[1200px] mx-auto w-full px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1
              className="text-3xl font-bold mb-2"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif", color: "#1a1a1a" }}
            >
              Search Results
            </h1>
            <p
              className="text-base"
              style={{ fontFamily: "Arial, sans-serif", color: "#666" }}
            >
              {filteredNews.length > 0
                ? `Found ${filteredNews.length} result${filteredNews.length !== 1 ? "s" : ""} for "${searchQuery}"`
                : `No results found for "${searchQuery}"`}
            </p>
          </div>

          {/* Results grid */}
          {filteredNews.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {paginatedNews.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white overflow-hidden hover:shadow-lg transition-shadow"
                    style={{ borderRadius: 0 }}
                  >
                    <a href="#" className="block overflow-hidden mb-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full object-cover hover:opacity-90 transition-opacity"
                        style={{ aspectRatio: "16/9" }}
                      />
                    </a>
                    <div className="p-4">
                      {item.category && (
                        <span
                          className="text-xs font-bold uppercase tracking-wider"
                          style={{
                            fontFamily: "Arial, sans-serif",
                            color: "#005b99",
                            letterSpacing: "0.05em",
                          }}
                        >
                          {item.category}
                        </span>
                      )}
                      {item.date && (
                        <p
                          className="text-xs mt-1 mb-2"
                          style={{ fontFamily: "Arial, sans-serif", color: "#888" }}
                        >
                          {item.date}
                        </p>
                      )}
                      
                      {/* Highlighted Title */}
                      <a
                        href="#"
                        className="text-base font-bold leading-snug hover:text-blue-800 transition-colors block mb-2"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                          color: "#1a1a1a",
                        }}
                      >
                        <HighlightedText
                          text={item.title}
                          keyword={searchQuery}
                          highlightClassName="bg-yellow-200 font-bold"
                        />
                      </a>

                      {/* Highlighted Description/Excerpt */}
                      {item.description && (
                        <p
                          className="text-sm leading-relaxed"
                          style={{ fontFamily: "Arial, sans-serif", color: "#555" }}
                        >
                          <HighlightedText
                            text={getExcerpt(item.description, searchQuery, 120)}
                            keyword={searchQuery}
                            highlightClassName="bg-yellow-200 font-bold"
                          />
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                    disabled={currentPage === 0}
                    className="w-8 h-8 flex items-center justify-center border border-gray-300 bg-white hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ borderRadius: 0 }}
                  >
                    <ChevronLeft size={15} />
                  </button>

                  <div className="flex gap-1.5">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i)}
                        className="w-2 h-2 rounded-full transition-colors"
                        style={{
                          backgroundColor: i === currentPage ? "#005b99" : "#cccccc",
                        }}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
                    disabled={currentPage === totalPages - 1}
                    className="w-8 h-8 flex items-center justify-center border border-gray-300 bg-white hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ borderRadius: 0 }}
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div
              className="bg-white p-12 text-center"
              style={{ borderRadius: 0 }}
            >
              <p
                className="text-lg"
                style={{ fontFamily: "Arial, sans-serif", color: "#666" }}
              >
                Try adjusting your search terms or browse our latest news.
              </p>
              <a
                href="/"
                className="mt-4 inline-block px-6 py-2.5 text-white font-bold text-sm uppercase tracking-wider"
                style={{
                  fontFamily: "Arial, sans-serif",
                  backgroundColor: "#005b99",
                  borderRadius: 0,
                }}
              >
                Back to Home
              </a>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
