import { configureStore } from "@reduxjs/toolkit"
import moviesReducer from "@/features/movies/moviesSlice"
import searchReducer from "@/features/search/searchSlice"
import watchlistReducer from "@/features/watchlist/watchlistSlice"

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    search: searchReducer,
    watchlist: watchlistReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
