import { Link } from "react-router-dom"
import { BookmarkCheck, BookmarkPlus, Star } from "lucide-react"
import { Movie } from "@/types/movies"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { addToWatchlist, removeFromWatchlist, selectIsInWatchlist } from "@/features/watchlist/watchlistSlice"

interface MovieCardProps {
  movie: Movie
  compact?: boolean
}

const imageBase = "https://image.tmdb.org/t/p/w500"

const MovieCard = ({ movie, compact = false }: MovieCardProps) => {
  const dispatch = useAppDispatch()
  const isSaved = useAppSelector((state) => selectIsInWatchlist(state, movie.id))

  const title = movie.title || movie.name || "Untitled"
  const releaseDate = movie.release_date || movie.first_air_date || "--"
  const posterUrl = movie.poster_path ? `${imageBase}${movie.poster_path}` : "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80"

  const toggleWatchlist = () => {
    if (isSaved) {
      dispatch(removeFromWatchlist(movie.id))
    } else {
      dispatch(addToWatchlist(movie))
    }
  }

  return (
    <div className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl bg-surface border border-border backdrop-blur">
      <Link to={`/movie/${movie.id}`} className="relative block h-64 w-full overflow-hidden bg-slate-800 sm:h-72">
        <img
          src={posterUrl}
          alt={title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">{releaseDate}</span>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/movie/${movie.id}`} className="line-clamp-2 text-base font-semibold leading-tight text-primary">
            {title}
          </Link>
          <div className="flex items-center gap-1 rounded-full bg-black/40 px-2 py-1 text-xs font-semibold text-amber-300">
            <Star className="h-3.5 w-3.5 text-amber-300" />
            {movie.vote_average.toFixed(1)}
          </div>
        </div>
        {!compact && <p className="line-clamp-2 text-sm text-secondary">{movie.overview || "No overview available."}</p>}
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xs uppercase tracking-wide text-secondary">Rating: {movie.vote_average.toFixed(1)}</span>
          <button
            onClick={toggleWatchlist}
            className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${isSaved ? "bg-emerald-500/20 text-emerald-200" : "bg-background border border-border text-primary hover:bg-accent hover:text-black"
              }`}
          >
            {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />} {isSaved ? "Saved" : "Watchlist"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default MovieCard
