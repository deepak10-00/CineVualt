/**
 * Generate a placeholder image URL for movies
 * This creates a simple colored placeholder to avoid 404 errors
 */
export function getPlaceholderImage(title: string, width: number = 500, height: number = 750): string {
    // Use a placeholder service or generate a simple colored background
    const encodedTitle = encodeURIComponent(title)
    return `https://placehold.co/${width}x${height}/1e293b/e2e8f0?text=${encodedTitle}`
}

/**
 * Get movie poster with fallback
 */
export function getMoviePoster(posterPath: string | null, title: string): string {
    if (!posterPath) {
        return getPlaceholderImage(title, 500, 750)
    }
    return posterPath
}

/**
 * Get movie backdrop with fallback
 */
export function getMovieBackdrop(backdropPath: string | null, title: string): string {
    if (!backdropPath) {
        return getPlaceholderImage(title, 1920, 1080)
    }
    return backdropPath
}
