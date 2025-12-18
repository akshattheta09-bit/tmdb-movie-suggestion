import { useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { fetchSearchResults, selectSearchError, selectSearchResults, selectSearchStatus } from "@/features/search/searchSlice"
import Loader from "@/components/Loader"
import ErrorState from "@/components/ErrorState"
import MovieGrid from "@/components/MovieGrid"

const SearchPage = () => {
  const [params] = useSearchParams()
  const query = params.get("q") || ""
  const dispatch = useAppDispatch()
  const results = useAppSelector(selectSearchResults)
  const status = useAppSelector(selectSearchStatus)
  const error = useAppSelector(selectSearchError)

  useEffect(() => {
    if (query) {
      dispatch(fetchSearchResults(query))
    }
  }, [dispatch, query])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Search</p>
          <h1 className="text-2xl font-bold text-primary">Results for "{query}"</h1>
        </div>
      </div>

      {status === "loading" && <Loader message="Searching movies..." />}
      {error && <ErrorState message={error} />}
      {status === "succeeded" && <MovieGrid movies={results} emptyMessage={`No results for "${query}".`} />}
      {!query && <ErrorState message="Type a search term above to get started." />}
    </div>
  )
}

export default SearchPage
