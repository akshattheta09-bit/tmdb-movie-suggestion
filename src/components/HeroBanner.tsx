import { useNavigate } from "react-router-dom"
import { Play, Info, Sparkles } from "lucide-react"
import { Movie } from "@/types/movies"

interface HeroBannerProps {
  featured?: Movie
}

const imageBase = "https://image.tmdb.org/t/p/original"

const HeroBanner = ({ featured }: HeroBannerProps) => {
  const navigate = useNavigate()
  const title = featured?.title || featured?.name || "Find your next favorite film"
  const backdrop = featured?.backdrop_path
    ? `${imageBase}${featured.backdrop_path}`
    : "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1400&q=80"

  return (
    <section className="relative mb-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-black via-background to-background p-6 md:p-10">
      <div className="absolute inset-0">
        <img src={backdrop} alt={title} className="h-full w-full object-cover opacity-40" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col gap-4 md:w-2/3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
          <Sparkles className="h-4 w-4" /> Trending now
        </div>
        <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">{title}</h1>
        <p className="max-w-2xl text-base text-slate-200 md:text-lg">
          {featured?.overview ||
            "Browse trending, top rated, and upcoming movies pulled live from TMDB. Build a watchlist and never miss the next must-watch title."}
        </p>
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <button
            onClick={() => featured && navigate(`/movie/${featured.id}`)}
            className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-black shadow-lg transition hover:brightness-95"
          >
            <Play className="h-4 w-4" /> Watch trailer
          </button>
          <button
            onClick={() => navigate("/watchlist")}
            className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-white transition hover:border-accent hover:text-accent"
          >
            <Info className="h-4 w-4" /> View watchlist
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
