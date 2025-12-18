import { Movie } from "@/types/movies"
import MovieCard from "./MovieCard"

interface MovieGridProps {
  movies: Movie[]
  emptyMessage?: string
}

const MovieGrid = ({ movies, emptyMessage }: MovieGridProps) => {
  if (!movies.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-slate-300">
        {emptyMessage || "No movies found."}
      </div>
    )
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default MovieGrid
