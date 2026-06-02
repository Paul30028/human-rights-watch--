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

const STORAGE_KEY = "hrw_search_history";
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
      title: "Sudan: Colombians Linked to Atrocities Trained in UAE Bases",
      image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&q=80",
      category: "News Release",
      date: "May 25, 2026",
      description: "An investigation reveals that Colombian military personnel have been trained at military bases in the United Arab Emirates, with connections to documented human rights abuses in Sudan. The training program raises serious concerns about international accountability.",
    } as NewsItem,
    {
      id: 2,
      title: "Bahrain: Migrant Workers, Harmed by Conflict, Get No Aid",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&q=80",
      category: "News Release",
      date: "June 2, 2026",
      description: "Migrant workers in Bahrain affected by regional conflicts receive inadequate government support and humanitarian assistance. Many face exploitation and lack access to basic services and legal protections.",
    },
    {
      id: 3,
      title: "Egypt: Barriers to Work for People with Disabilities",
      image: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=400&q=80",
      category: "News Release",
      date: "June 1, 2026",
      description: "People with disabilities in Egypt face significant employment discrimination and structural barriers preventing them from accessing job opportunities and economic participation.",
    },
    {
      id: 4,
      title: "Trump Administration's 'Anti-Weaponization Fund' Weaponizes Redress",
      image: "https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=400&q=80",
      category: "News Release",
      date: "June 1, 2026",
      description: "Critics argue that the administration's anti-weaponization initiative undermines legitimate accountability mechanisms and prevents victims from accessing justice and remedies for human rights violations.",
    },
    {
      id: 5,
      title: "China: No Justice for Tiananmen Massacre 37 Years On",
      image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&q=80",
      category: "News Release",
      date: "June 1, 2026",
      description: "Decades after the 1989 Tiananmen Square incident, victims and their families continue to be denied justice, accountability, and official recognition of the events that occurred.",
    },
    {
      id: 6,
      title: "Outspoken Critic of Mali's Junta Still Missing a Month On",
      image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400&q=80",
      category: "News Release",
      date: "June 1, 2026",
      description: "A prominent critic of Mali's military government has been missing for over a month, raising concerns about enforced disappearances and political repression in the country.",
    },
    {
      id: 7,
      title: "South Korean Same-Sex Couple Seeks Marriage Benefit",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80",
      category: "News Release",
      date: "May 28, 2026",
      description: "A same-sex couple in South Korea is challenging discriminatory laws by seeking spousal benefits, highlighting ongoing legal barriers to equality and recognition of LGBTQ+ relationships.",
    },
    {
      id: 8,
      title: "Russia: LGBT Rights Groups Further Criminalized",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
      category: "News Release",
      date: "May 28, 2026",
      description: "Russian authorities continue to expand restrictions on LGBTQ+ organizations, imposing additional criminal penalties that further marginalize and endanger sexual and gender minorities.",
    },
    {
      id: 9,
      title: "Kazakhstan: Psychiatric Detention of Activist Priest",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&q=80",
      category: "News Release",
      date: "May 28, 2026",
      description: "A defrocked Russian Orthodox priest and activist has been forcibly transferred to a psychiatric facility in Kazakhstan, raising concerns about misuse of mental health systems for political repression.",
    },
    {
      id: 10,
      title: "Attacks on Health",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=80",
      category: "Feature",
      date: "May 28, 2026",
      description: "Healthcare workers and facilities face unprecedented attacks in conflict zones, threatening access to medical care and violating international humanitarian law.",
    },
    {
      id: 11,
      title: "Brazil: Ensure Independent Criminal Investigations in Rio State",
      image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=400&q=80",
      category: "News Release",
      date: "May 28, 2026",
      description: "Brazilian authorities must establish independent investigation mechanisms to address allegations of extrajudicial killings and police violence in Rio de Janeiro.",
    },
    {
      id: 12,
      title: "What Rights Observers Are Watching in Armenia's Elections",
      image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=400&q=80",
      category: "Dispatches",
      date: "May 27, 2026",
      description: "Human rights monitors are closely observing Armenia's electoral process to ensure democratic principles are upheld and citizens' rights to free and fair elections are protected.",
    },
  ] as NewsItem[]);

  const filteredNews = searchQuery.trim()
    ? allNews.filter((item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allNews;

  const addToHistory = (query: string) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    // Remove if already exists
    const filtered = searchHistory.filter((item) => item !== trimmedQuery);
    // Add to front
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
