import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit"
import { fetchCategory, fetchMovieDetails } from "@/services/tmdbClient"
import { Movie, MovieCategory, MovieDetails, TMDBListResponse } from "@/types/movies"
import { RootState } from "@/app/store"

interface MoviesState {
  categories: Record<MovieCategory, Movie[]>
  status: Record<MovieCategory | "details", "idle" | "loading" | "succeeded" | "failed">
  details: Record<number, MovieDetails>
  error: string | null
}

const initialState: MoviesState = {
  categories: {
    trending: [],
    popular: [],
    top_rated: [],
    upcoming: [],
  },
  status: {
    trending: "idle",
    popular: "idle",
    top_rated: "idle",
    upcoming: "idle",
    details: "idle",
  },
  details: {},
  error: null,
}

export const fetchMoviesByCategory = createAsyncThunk<
  { category: MovieCategory; results: Movie[] },
  MovieCategory
>("movies/fetchByCategory", async (category: MovieCategory) => {
  const data: TMDBListResponse<Movie> = await fetchCategory(category)
  return { category, results: data.results }
})

export const fetchMovieDetailsById = createAsyncThunk<MovieDetails, number>(
  "movies/fetchDetails",
  async (movieId: number) => {
    const data = await fetchMovieDetails(movieId)
    return data
  }
)

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    setMoviesForCategory(state: MoviesState, action: PayloadAction<{ category: MovieCategory; movies: Movie[] }>) {
      state.categories[action.payload.category] = action.payload.movies
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMoviesByCategory.pending, (state: MoviesState, action) => {
        state.status[action.meta.arg] = "loading"
        state.error = null
      })
      .addCase(fetchMoviesByCategory.fulfilled, (state: MoviesState, action: PayloadAction<{ category: MovieCategory; results: Movie[] }>) => {
        state.status[action.payload.category] = "succeeded"
        state.categories[action.payload.category] = action.payload.results
      })
      .addCase(fetchMoviesByCategory.rejected, (state: MoviesState, action) => {
        state.status[action.meta.arg] = "failed"
        state.error = action.error.message || "Failed to fetch movies"
      })
      .addCase(fetchMovieDetailsById.pending, (state: MoviesState) => {
        state.status.details = "loading"
        state.error = null
      })
      .addCase(fetchMovieDetailsById.fulfilled, (state: MoviesState, action: PayloadAction<MovieDetails>) => {
        state.status.details = "succeeded"
        state.details[action.payload.id] = action.payload
      })
      .addCase(fetchMovieDetailsById.rejected, (state: MoviesState, action) => {
        state.status.details = "failed"
        state.error = action.error.message || "Failed to fetch movie details"
      })
  },
})

export const { setMoviesForCategory } = moviesSlice.actions

export const selectMoviesByCategory = (state: RootState, category: MovieCategory) =>
  state.movies.categories[category]

export const selectMovieStatus = (state: RootState, category: MovieCategory | "details") =>
  state.movies.status[category]

export const selectMovieDetailsById = (state: RootState, id: number) => state.movies.details[id]

export const selectMovieError = (state: RootState) => state.movies.error

export default moviesSlice.reducer
