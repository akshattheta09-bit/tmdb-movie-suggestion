import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { fetchMoviesByCategory, selectMovieError, selectMovieStatus, selectMoviesByCategory } from "@/features/movies/moviesSlice"
import MovieRow from "@/components/MovieRow"
import HeroBanner from "@/components/HeroBanner"

const HomePage = () => {
  const dispatch = useAppDispatch()
  const trending = useAppSelector((state) => selectMoviesByCategory(state, "trending"))
  const popular = useAppSelector((state) => selectMoviesByCategory(state, "popular"))
  const topRated = useAppSelector((state) => selectMoviesByCategory(state, "top_rated"))
  const upcoming = useAppSelector((state) => selectMoviesByCategory(state, "upcoming"))

  const movieError = useAppSelector(selectMovieError)
  const trendingStatus = useAppSelector((state) => selectMovieStatus(state, "trending"))
  const popularStatus = useAppSelector((state) => selectMovieStatus(state, "popular"))
  const topRatedStatus = useAppSelector((state) => selectMovieStatus(state, "top_rated"))
  const upcomingStatus = useAppSelector((state) => selectMovieStatus(state, "upcoming"))

  useEffect(() => {
    dispatch(fetchMoviesByCategory("trending"))
    dispatch(fetchMoviesByCategory("popular"))
    dispatch(fetchMoviesByCategory("top_rated"))
    dispatch(fetchMoviesByCategory("upcoming"))
  }, [dispatch])

  return (
    <div className="space-y-10">
      <HeroBanner featured={trending[0]} />
      <MovieRow
        id="trending"
        title="Trending Now"
        movies={trending}
        loading={trendingStatus === "loading"}
        error={movieError}
      />
      <MovieRow
        id="popular"
        title="Popular"
        movies={popular}
        loading={popularStatus === "loading"}
        error={movieError}
      />
      <MovieRow
        id="top-rated"
        title="Top Rated"
        movies={topRated}
        loading={topRatedStatus === "loading"}
        error={movieError}
      />
      <MovieRow
        id="upcoming"
        title="Upcoming"
        movies={upcoming}
        loading={upcomingStatus === "loading"}
        error={movieError}
      />
    </div>
  )
}

export default HomePage
