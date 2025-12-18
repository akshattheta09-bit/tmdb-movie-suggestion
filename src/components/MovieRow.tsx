import MovieCard from "./MovieCard"
import { Movie } from "@/types/movies"
import SectionTitle from "./SectionTitle"
import Loader from "./Loader"
import ErrorState from "./ErrorState"

interface MovieRowProps {
  id?: string
  title: string
  movies: Movie[]
  loading?: boolean
  error?: string | null
}

const MovieRow = ({ id, title, movies, loading, error }: MovieRowProps) => {
  return (
    <section id={id} className="space-y-3">
      <SectionTitle title={title} />
      {loading && <Loader message="Loading movies..." />}
      {error && <ErrorState message={error} />}
      <div className="scrollbar-hide flex gap-4 overflow-x-auto pb-2">
        {movies.map((movie) => (
          <div key={movie.id} className="w-44 sm:w-52 md:w-56">
            <MovieCard movie={movie} compact />
          </div>
        ))}
      </div>
    </section>
  )
}

export default MovieRow
