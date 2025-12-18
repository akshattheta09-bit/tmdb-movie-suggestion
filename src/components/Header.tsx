import { Link, NavLink, useNavigate } from "react-router-dom"
import { Flame, Home, ListVideo, Star, Sun, Moon, Clapperboard } from "lucide-react"
import { useEffect, useState } from "react"
import SearchBar from "./SearchBar.tsx"
import Chatbot from "./Chatbot.tsx"

const navLinkBase = "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-secondary transition hover:bg-surface hover:text-primary"

const Header = () => {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm font-bold uppercase tracking-[0.12em] text-primary shadow"
          >
            <Clapperboard className="h-5 w-5 text-accent" />
            Mini IMDb
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            <NavLink to="/" className={({ isActive }: { isActive: boolean }) => `${navLinkBase} ${isActive ? "bg-surface text-primary" : ""}`}>
              <Home className="h-4 w-4" /> Home
            </NavLink>
            <a href="#trending" className={navLinkBase}>
              <Flame className="h-4 w-4" /> Trending
            </a>
            <a href="#top-rated" className={navLinkBase}>
              <Star className="h-4 w-4" /> Top Rated
            </a>
            <NavLink to="/watchlist" className={({ isActive }: { isActive: boolean }) => `${navLinkBase} ${isActive ? "bg-surface text-primary" : ""}`}>
              <ListVideo className="h-4 w-4" /> Watchlist
            </NavLink>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
          <SearchBar />
          <Link
            to="/watchlist"
            className="hidden items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm font-semibold text-primary transition hover:border-accent hover:text-accent md:flex"
          >
            <ListVideo className="h-4 w-4" />
            Watchlist
          </Link>
          <button
            onClick={() => setIsDark((prev) => !prev)}
            className="flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm font-semibold text-primary transition hover:border-accent hover:text-accent"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Chatbot />
        </div>
      </div>
    </header>
  )
}

export default Header
