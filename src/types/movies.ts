export type MovieCategory = "trending" | "popular" | "top_rated" | "upcoming"

export interface Genre {
  id: number
  name: string
}

export interface Movie {
  id: number
  title?: string
  name?: string
  overview: string
  poster_path: string | null
  backdrop_path?: string | null
  release_date?: string
  first_air_date?: string
  vote_average: number
  vote_count: number
  genre_ids?: number[]
}

export interface MovieDetails extends Movie {
  runtime?: number
  genres?: Genre[]
  tagline?: string
  status?: string
  homepage?: string
  credits?: {
    cast: CastMember[]
  }
  videos?: {
    results: Video[]
  }
}

export interface CastMember {
  id: number
  name: string
  character?: string
  profile_path?: string | null
}

export interface Video {
  id: string
  key: string
  name: string
  site: string
  type: string
}

export interface TMDBListResponse<T> {
  page: number
  results: T[]
  total_pages: number
  total_results: number
}
