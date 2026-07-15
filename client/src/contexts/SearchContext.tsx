import { createContext, useContext, useState, ReactNode } from "react";

export interface NewsItem {
  id: number;
  title: string;
  image: string;
  category?: string;
  date?: string;
  description?: string;
}

interface SearchContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredNews: NewsItem[];
  allNews: NewsItem[];
  setAllNews: (news: NewsItem[]) => void;
  searchHistory: string[];
  addToHistory: (query: string) => void;
  clearHistory: () => void;
  removeFromHistory: (query: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

const STORAGE_KEY = "pawhope_search_history";
const MAX_HISTORY = 8;

function loadSearchHistory(): string[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveSearchHistory(history: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch {
    // Silently fail if localStorage is not available
  }
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchHistory, setSearchHistory] = useState<string[]>(loadSearchHistory);
  const [allNews, setAllNews] = useState<NewsItem[]>([
    {
      id: 1,
      title: "Flood Rescues: 340 Dogs Saved After Monsoon in South Asia",
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80",
      category: "Rescue",
      date: "June 10, 2026",
      description:
        "Rescue teams pulled hundreds of dogs from floodwaters and temporary camps. Donor-funded boats, food, and veterinary kits made the operation possible.",
    },
    {
      id: 2,
      title: "Mobile Clinic Treats 500 Street Cats in One Weekend",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80",
      category: "Program",
      date: "June 8, 2026",
      description:
        "A mobile clinic offered vaccines, treatment, and spay/neuter for free-roaming cats with community caretakers.",
    },
    {
      id: 3,
      title: "Puppy Mill Closure: 89 Dogs Headed to Foster Homes",
      image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80",
      category: "Rescue",
      date: "June 5, 2026",
      description:
        "After a large breeding facility was shut down, PawHope partners provided transport, medical triage, and foster placement.",
    },
    {
      id: 4,
      title: "Senior Sanctuary Opens for Abandoned Older Pets",
      image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&q=80",
      category: "Sanctuary",
      date: "June 2, 2026",
      description:
        "A new sanctuary welcomes senior dogs and cats who are often overlooked in traditional shelters.",
    },
    {
      id: 5,
      title: "Community Spay/Neuter Drive Hits Record Numbers",
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80",
      category: "Program",
      date: "May 30, 2026",
      description:
        "Volunteers and veterinarians completed a record week of surgeries, reducing future overpopulation and suffering.",
    },
    {
      id: 6,
      title: "Volunteers Airlift Injured Wildlife After Wildfires",
      image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&q=80",
      category: "Emergency",
      date: "May 28, 2026",
      description:
        "Air and ground teams moved injured animals from fire zones to partner clinics for intensive care.",
    },
    {
      id: 7,
      title: "Adopt-a-Thon: 1,200 Forever Homes in 48 Hours",
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&q=80",
      category: "Adoption",
      date: "May 25, 2026",
      description:
        "A coordinated adopt-a-thon across partner shelters connected pets with families and cleared space for new rescues.",
    },
    {
      id: 8,
      title: "New Shelter Partnerships Across Latin America",
      image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&q=80",
      category: "Partnership",
      date: "May 22, 2026",
      description:
        "Expanded collaborations bring training, medical funding, and global donor support to regional shelters.",
    },
    {
      id: 9,
      title: "Meet Luna: From the streets to a forever home",
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80",
      category: "Success Story",
      date: "June 10, 2026",
      description:
        "Luna recovered from flood injuries with donor-funded surgery and found a loving home overseas.",
    },
    {
      id: 10,
      title: "How monthly gifts keep clinics open year-round",
      image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80",
      category: "Donate",
      date: "May 20, 2026",
      description:
        "Reliable monthly donations allow teams to stock medicine, pay veterinary staff, and plan emergency responses.",
    },
    {
      id: 11,
      title: "Street to Safety: community feeding and care",
      image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&q=80",
      category: "Report",
      date: "May 18, 2026",
      description:
        "A field report on how feeders, clinics, and education reduce suffering among free-roaming animals.",
    },
    {
      id: 12,
      title: "Donor Impact Report 2025",
      image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&q=80",
      category: "Report",
      date: "May 15, 2026",
      description:
        "Transparent breakdown of where gifts went — rescues funded, surgeries performed, and homes found.",
    },
  ] as NewsItem[]);

  const filteredNews = searchQuery.trim()
    ? allNews.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
        (item.category?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
      )
    : allNews;

  const addToHistory = (query: string) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    const filtered = searchHistory.filter((item) => item !== trimmedQuery);
    const updated = [trimmedQuery, ...filtered].slice(0, MAX_HISTORY);
    setSearchHistory(updated);
    saveSearchHistory(updated);
  };

  const clearHistory = () => {
    setSearchHistory([]);
    saveSearchHistory([]);
  };

  const removeFromHistory = (query: string) => {
    const updated = searchHistory.filter((item) => item !== query);
    setSearchHistory(updated);
    saveSearchHistory(updated);
  };

  return (
    <SearchContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        filteredNews,
        allNews,
        setAllNews: setAllNews as (news: NewsItem[]) => void,
        searchHistory,
        addToHistory,
        clearHistory,
        removeFromHistory,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within SearchProvider");
  }
  return context;
}
