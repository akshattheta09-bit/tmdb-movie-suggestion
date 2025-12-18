import { useEffect } from "react"
import { useParams } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { fetchMovieDetailsById, selectMovieDetailsById, selectMovieError, selectMovieStatus } from "@/features/movies/moviesSlice"
import Loader from "@/components/Loader"
import ErrorState from "@/components/ErrorState"
import { addToWatchlist, removeFromWatchlist, selectIsInWatchlist } from "@/features/watchlist/watchlistSlice"
import { Play, Clock, Calendar, Sparkles, Ticket, BookmarkPlus, BookmarkX } from "lucide-react"
import { MovieDetails, Video } from "@/types/movies"

const imageBase = "https://image.tmdb.org/t/p/w500"
const backdropBase = "https://image.tmdb.org/t/p/original"

const MovieDetailsPage = () => {
  const { id } = useParams()
  const movieId = Number(id)
  const dispatch = useAppDispatch()
  const movie = useAppSelector((state) => selectMovieDetailsById(state, movieId))
  const status = useAppSelector((state) => selectMovieStatus(state, "details"))
  const error = useAppSelector(selectMovieError)
  const isSaved = useAppSelector((state) => selectIsInWatchlist(state, movieId))

  useEffect(() => {
    if (Number.isFinite(movieId)) {
      dispatch(fetchMovieDetailsById(movieId))
    }
  }, [dispatch, movieId])

  const toggleWatchlist = () => {
    if (!movie) return
    if (isSaved) dispatch(removeFromWatchlist(movie.id))
    else dispatch(addToWatchlist(movie))
  }

  if (status === "loading") return <Loader message="Loading movie details..." />
  if (error) return <ErrorState message={error} />
  if (!movie) return <ErrorState message="Movie not found." />

  const backdrop = movie.backdrop_path
    ? `${backdropBase}${movie.backdrop_path}`
    : "https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?auto=format&fit=crop&w=1600&q=80"
  const poster = movie.poster_path ? `${imageBase}${movie.poster_path}` : undefined
  const year = (movie.release_date || "").slice(0, 4)
  const trailer = movie.videos?.results.find((v: Video) => v.site === "YouTube" && v.type === "Trailer")

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-black via-background to-background">
        <div className="absolute inset-0">
          <img src={backdrop} alt={movie.title} className="h-full w-full object-cover opacity-40" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-background/70 to-transparent" />
        </div>

        <div className="relative z-10 grid gap-8 p-6 md:grid-cols-[320px,1fr] md:p-10">
          <div className="overflow-hidden rounded-2xl bg-black/40 shadow-card">
            {poster ? (
              <img src={poster} alt={movie.title} className="h-full w-full object-cover" loading="lazy" />
            ) : (
              <div className="flex h-full min-h-[420px] items-center justify-center bg-slate-800 text-slate-300">No Poster</div>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <Sparkles className="h-4 w-4" /> {movie.status || "Released"}
              {year && <span className="rounded-full bg-white/10 px-2 py-1 text-white">{year}</span>}
            </div>
            <h1 className="font-display text-3xl font-bold text-white md:text-4xl">{movie.title || movie.name}</h1>
            <p className="text-base text-slate-200 md:max-w-3xl">{movie.overview}</p>

            <div className="flex flex-wrap gap-3 text-sm text-slate-200">
              {movie.genres?.map((genre) => (
                <span key={genre.id} className="badge bg-white/10 text-white">
                  <Ticket className="mr-1 h-4 w-4" /> {genre.name}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200">
              {movie.runtime ? (
                <span className="badge bg-white/10 text-white">
                  <Clock className="mr-1 h-4 w-4" /> {movie.runtime} min
                </span>
              ) : null}
              {movie.release_date ? (
                <span className="badge bg-white/10 text-white">
                  <Calendar className="mr-1 h-4 w-4" /> {movie.release_date}
                </span>
              ) : null}
              <span className="badge bg-white/10 text-white">⭐ {movie.vote_average.toFixed(1)} ({movie.vote_count} votes)</span>
            </div>

            <div className="flex flex-wrap gap-3">
              {trailer ? (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition hover:brightness-95"
                >
                  <Play className="h-4 w-4" /> Watch trailer
                </a>
              ) : null}
              <button
                onClick={toggleWatchlist}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${isSaved ? "bg-emerald-500/20 text-emerald-100" : "border border-white/20 bg-white/10 text-white hover:border-accent hover:text-accent"
                  }`}
              >
                {isSaved ? <BookmarkX className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />} {isSaved ? "Remove from watchlist" : "Save to watchlist"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {movie.credits?.cast?.length ? (
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-primary">Top Cast</h2>
          <div className="scrollbar-hide flex gap-4 overflow-x-auto pb-2">
            {movie.credits.cast.slice(0, 12).map((person) => (
              <div key={person.id} className="w-32 shrink-0 overflow-hidden rounded-xl bg-surface border border-border text-center">
                {person.profile_path ? (
                  <img
                    src={`${imageBase}${person.profile_path}`}
                    alt={person.name}
                    className="h-36 w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-36 items-center justify-center bg-slate-800 text-xs text-slate-200">No Photo</div>
                )}
                <div className="p-2 text-xs text-primary">
                  <p className="font-semibold leading-tight">{person.name}</p>
                  <p className="text-[11px] text-secondary">{person.character}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default MovieDetailsPage
