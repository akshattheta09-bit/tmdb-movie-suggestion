import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { Movie } from "@/types/movies"
import { RootState } from "@/app/store"

const loadWatchlist = (): Movie[] => {
  if (typeof localStorage === "undefined") return []
  try {
    const stored = localStorage.getItem("watchlist")
    return stored ? (JSON.parse(stored) as Movie[]) : []
  } catch (err) {
    console.warn("Failed to parse watchlist", err)
    return []
  }
}

const saveWatchlist = (items: Movie[]) => {
  if (typeof localStorage === "undefined") return
  try {
    localStorage.setItem("watchlist", JSON.stringify(items))
  } catch (err) {
    console.warn("Failed to persist watchlist", err)
  }
}

interface WatchlistState {
  items: Movie[]
}

const initialState: WatchlistState = {
  items: loadWatchlist(),
}

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    addToWatchlist(state: WatchlistState, action: PayloadAction<Movie>) {
      const exists = state.items.some((m) => m.id === action.payload.id)
      if (!exists) {
        state.items.push(action.payload)
        saveWatchlist(state.items)
      }
    },
    removeFromWatchlist(state: WatchlistState, action: PayloadAction<number>) {
      state.items = state.items.filter((m) => m.id !== action.payload)
      saveWatchlist(state.items)
    },
    clearWatchlist(state: WatchlistState) {
      state.items = []
      saveWatchlist(state.items)
    },
  },
})

export const { addToWatchlist, removeFromWatchlist, clearWatchlist } = watchlistSlice.actions

export const selectWatchlist = (state: RootState) => state.watchlist.items
export const selectIsInWatchlist = (state: RootState, movieId: number) =>
  state.watchlist.items.some((m: Movie) => m.id === movieId)

export default watchlistSlice.reducer
