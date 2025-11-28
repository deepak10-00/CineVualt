import { Movie, SortOption } from './types'
import moviesData from '@/data/movies.json'

export async function getMovies(): Promise<Movie[]> {
    // Simulate network delay
    // await new Promise((resolve) => setTimeout(resolve, 100))
    return moviesData as Movie[]
}

export async function getMovieById(id: number): Promise<Movie | undefined> {
    const movies = await getMovies()
    return movies.find((movie) => movie.id === id)
}

export async function getMoviesByGenre(genre: string): Promise<Movie[]> {
    const movies = await getMovies()
    return movies.filter((movie) => movie.genres.includes(genre))
}

export async function getFeaturedMovies(): Promise<Movie[]> {
    const movies = await getMovies()
    return movies.filter((movie) => movie.vote_average > 8.0).slice(0, 5)
}

export async function searchMovies(query: string): Promise<Movie[]> {
    const movies = await getMovies()
    const lowerQuery = query.toLowerCase()
    return movies.filter((movie) =>
        movie.title.toLowerCase().includes(lowerQuery) ||
        movie.genres.some(g => g.toLowerCase().includes(lowerQuery))
    )
}

export async function getSimilarMovies(id: number): Promise<Movie[]> {
    const movie = await getMovieById(id)
    if (!movie) return []

    const allMovies = await getMovies()

    return allMovies
        .filter(m => m.id !== id)
        .map(m => ({
            ...m,
            matchScore: m.genres.filter(g => movie.genres.includes(g)).length
        }))
        .filter(m => m.matchScore > 0)
        .sort((a, b) => b.matchScore - a.matchScore) // Sort by most matching genres
        .slice(0, 4)
}
