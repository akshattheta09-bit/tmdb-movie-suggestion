import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit"
import { searchMovies } from "@/services/tmdbClient"
import { Movie, TMDBListResponse } from "@/types/movies"
import { RootState } from "@/app/store"

interface SearchState {
  query: string
  results: Movie[]
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
}

const initialState: SearchState = {
  query: "",
  results: [],
  status: "idle",
  error: null,
}

export const fetchSearchResults = createAsyncThunk<
  { query: string; results: Movie[] },
  string
>("search/fetch", async (query: string) => {
  const data: TMDBListResponse<Movie> = await searchMovies(query)
  return { query, results: data.results }
})

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setQuery(state: SearchState, action: PayloadAction<string>) {
      state.query = action.payload
    },
    clearResults(state: SearchState) {
      state.results = []
      state.query = ""
      state.status = "idle"
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSearchResults.pending, (state: SearchState, action) => {
        state.status = "loading"
        state.query = action.meta.arg
        state.error = null
      })
      .addCase(fetchSearchResults.fulfilled, (state: SearchState, action) => {
        state.status = "succeeded"
        state.query = action.payload.query
        state.results = action.payload.results
      })
      .addCase(fetchSearchResults.rejected, (state: SearchState, action) => {
        state.status = "failed"
        state.error = action.error.message || "Failed to search"
      })
  },
})

export const { setQuery, clearResults } = searchSlice.actions

export const selectSearchQuery = (state: RootState) => state.search.query
export const selectSearchResults = (state: RootState) => state.search.results
export const selectSearchStatus = (state: RootState) => state.search.status
export const selectSearchError = (state: RootState) => state.search.error

export default searchSlice.reducer
