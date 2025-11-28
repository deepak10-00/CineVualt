import { MetadataRoute } from 'next'
import { getMovies } from '@/lib/movies'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const movies = await getMovies()
    const baseUrl = 'https://movie-directory-demo.vercel.app'

    const movieUrls = movies.map((movie) => ({
        url: `${baseUrl}/movies/${movie.id}`,
        lastModified: new Date(),
    }))

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
        },
        {
            url: `${baseUrl}/movies`,
            lastModified: new Date(),
        },
        ...movieUrls,
    ]
}
