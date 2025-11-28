export interface Movie {
  id: number
  title: string
  tagline?: string
  overview: string
  poster_path: string
  backdrop_path: string
  release_date: string
  vote_average: number
  vote_count: number
  genres: string[]
  runtime?: number
  cast: CastMember[]
  director?: string
}

export interface CastMember {
  name: string
  character: string
  profile_path?: string
}

export type SortOption = 'popularity' | 'rating' | 'year' | 'title'
