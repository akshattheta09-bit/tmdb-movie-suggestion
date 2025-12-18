import { FormEvent, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Search } from "lucide-react"
import { useAppDispatch } from "@/app/hooks"
import { fetchSearchResults, setQuery } from "@/features/search/searchSlice"

const SearchBar = () => {
  const [term, setTerm] = useState("")
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!term.trim()) return
    dispatch(setQuery(term))
    dispatch(fetchSearchResults(term))
    navigate(`/search?q=${encodeURIComponent(term)}`)
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md items-center rounded-full bg-surface border border-border px-3 py-2 text-sm text-primary shadow-inner">
      <Search className="mr-2 h-4 w-4 text-secondary" />
      <input
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search movies..."
        className="flex-1 bg-transparent text-sm text-primary placeholder:text-secondary focus:outline-none"
      />
      <button type="submit" className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-surface transition hover:brightness-95">
        Go
      </button>
    </form>
  )
}

export default SearchBar
