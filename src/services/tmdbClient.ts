import { MovieCategory, TMDBListResponse, Movie, MovieDetails } from "@/types/movies"

const TMDB_BASE = "https://api.themoviedb.org/3"
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

if (!API_KEY) {
  console.warn("TMDB API key is missing. Set VITE_TMDB_API_KEY in your .env file.")
}

const withKey = (path: string, params: Record<string, string> = {}) => {
  const url = new URL(`${TMDB_BASE}${path}`)
  url.searchParams.set("api_key", API_KEY || "")
  url.searchParams.set("language", "en-US")
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))
  return url.toString()
}

const categoryPath: Record<MovieCategory, string> = {
  trending: "/trending/movie/day",
  popular: "/movie/popular",
  top_rated: "/movie/top_rated",
  upcoming: "/movie/upcoming",
}

export async function fetchCategory(category: MovieCategory): Promise<TMDBListResponse<Movie>> {
  const res = await fetch(withKey(categoryPath[category]))
  if (!res.ok) {
    throw new Error(`Failed to load ${category} movies`)
  }
  return res.json()
}

export async function fetchMovieDetails(movieId: number): Promise<MovieDetails> {
  const res = await fetch(
    withKey(`/movie/${movieId}`, {
      append_to_response: "credits,videos",
    })
  )
  if (!res.ok) {
    throw new Error("Failed to load movie details")
  }
  return res.json()
}

export async function searchMovies(query: string): Promise<TMDBListResponse<Movie>> {
  const res = await fetch(
    withKey("/search/movie", {
      query,
      include_adult: "false",
    })
  )
  if (!res.ok) {
    throw new Error("Failed to search movies")
  }
  return res.json()
}
