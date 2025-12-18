import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { clearWatchlist, selectWatchlist } from "@/features/watchlist/watchlistSlice"
import MovieGrid from "@/components/MovieGrid"
import { Trash2 } from "lucide-react"

const WatchlistPage = () => {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectWatchlist)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Watchlist</p>
          <h1 className="text-2xl font-bold text-primary">Your saved titles</h1>
          <p className="text-sm text-secondary">{items.length} item(s)</p>
        </div>
        {items.length > 0 && (
          <button
            onClick={() => dispatch(clearWatchlist())}
            className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition hover:border-red-400 hover:text-red-400"
          >
            <Trash2 className="h-4 w-4" /> Clear all
          </button>
        )}
      </div>

      <MovieGrid movies={items} emptyMessage="Your watchlist is empty. Save movies from any card." />
    </div>
  )
}

export default WatchlistPage
