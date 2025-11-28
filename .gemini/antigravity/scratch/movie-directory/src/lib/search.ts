import { Movie } from './types'

export interface FilterOptions {
    genres: string[]
    yearRange: [number, number]
    ratingRange: [number, number]
    sortBy: 'title' | 'rating' | 'year' | 'popularity'
}

export function searchMovies(movies: Movie[], query: string): Movie[] {
    if (!query.trim()) return movies

    const lowerQuery = query.toLowerCase()
    return movies.filter(movie =>
        movie.title.toLowerCase().includes(lowerQuery) ||
        movie.overview.toLowerCase().includes(lowerQuery) ||
        movie.director?.toLowerCase().includes(lowerQuery) ||
        movie.genres.some(genre => genre.toLowerCase().includes(lowerQuery))
    )
}

export function filterMovies(movies: Movie[], filters: Partial<FilterOptions>): Movie[] {
    let filtered = [...movies]

    // Filter by genres
    if (filters.genres && filters.genres.length > 0) {
        filtered = filtered.filter(movie =>
            filters.genres!.some(genre => movie.genres.includes(genre))
        )
    }

    // Filter by year range
    if (filters.yearRange) {
        const [minYear, maxYear] = filters.yearRange
        filtered = filtered.filter(movie => {
            const year = new Date(movie.release_date).getFullYear()
            return year >= minYear && year <= maxYear
        })
    }

    // Filter by rating range
    if (filters.ratingRange) {
        const [minRating, maxRating] = filters.ratingRange
        filtered = filtered.filter(movie =>
            movie.vote_average >= minRating && movie.vote_average <= maxRating
        )
    }

    return filtered
}

export function sortMovies(movies: Movie[], sortBy: FilterOptions['sortBy']): Movie[] {
    const sorted = [...movies]

    switch (sortBy) {
        case 'title':
            return sorted.sort((a, b) => a.title.localeCompare(b.title))
        case 'rating':
            return sorted.sort((a, b) => b.vote_average - a.vote_average)
        case 'year':
            return sorted.sort((a, b) =>
                new Date(b.release_date).getTime() - new Date(a.release_date).getTime()
            )
        case 'popularity':
            return sorted.sort((a, b) => b.vote_count - a.vote_count)
        default:
            return sorted
    }
}

export function getAllGenres(movies: Movie[]): string[] {
    const genresSet = new Set<string>()
    movies.forEach(movie => {
        movie.genres.forEach(genre => genresSet.add(genre))
    })
    return Array.from(genresSet).sort()
}

export function getYearRange(movies: Movie[]): [number, number] {
    const years = movies.map(movie => new Date(movie.release_date).getFullYear())
    return [Math.min(...years), Math.max(...years)]
}
