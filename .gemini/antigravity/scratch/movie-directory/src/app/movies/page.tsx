import { getMovies, searchMovies } from "@/lib/movies"
import { MovieCard } from "@/components/movie-card"
import { Input } from "@/components/ui/input"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { PageHeader } from "@/components/page-header"
import { Search } from "lucide-react"

interface MoviesPageProps {
    searchParams: Promise<{
        q?: string
        genre?: string
        sort?: string
    }>
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
    const { q: query, genre, sort } = await searchParams

    let movies = query ? await searchMovies(query) : await getMovies()

    if (genre && genre !== "All") {
        movies = movies.filter((movie) => movie.genres.includes(genre))
    }

    if (sort === "rating") {
        movies.sort((a, b) => b.vote_average - a.vote_average)
    } else if (sort === "year") {
        movies.sort((a, b) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime())
    }

    const allGenres = Array.from(new Set((await getMovies()).flatMap(m => m.genres))).sort()

    return (
        <div className="min-h-screen">
            <BreadcrumbNav items={[{ label: "Movies" }]} />

            <PageHeader
                title="All Movies"
                description="Explore our complete collection of movies"
            >
                <form className="flex gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:w-[300px]">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            name="q"
                            placeholder="Search movies..."
                            defaultValue={query}
                            className="pl-9"
                        />
                    </div>
                </form>
            </PageHeader>

            <div className="container py-8">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>

                {movies.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground">
                        <p className="text-lg">No movies found.</p>
                        {query && (
                            <p className="text-sm mt-2">Try searching with different keywords.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
