import { notFound } from "next/navigation"
import { Calendar, Clock, Star } from "lucide-react"
import { getMovieById, getSimilarMovies } from "@/lib/movies"
import { MovieSection } from "@/components/movie-section"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ImageWithFallback } from "@/components/image-with-fallback"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"

interface MoviePageProps {
    params: Promise<{
        id: string
    }>
}

export async function generateStaticParams() {
    // In a real app with thousands of movies, we might not statically generate all of them,
    // or use ISR. For this small dataset, we can generate all.
    // const movies = await getMovies()
    // return movies.map((movie) => ({ id: movie.id.toString() }))
    return [] // Generate on demand for now to save build time/complexity
}

export default async function MoviePage({ params }: MoviePageProps) {
    const { id } = await params
    const movie = await getMovieById(parseInt(id))

    if (!movie) {
        notFound()
    }

    const similarMovies = await getSimilarMovies(movie.id)

    return (
        <div className="min-h-screen">
            <BreadcrumbNav
                items={[
                    { label: "Movies", href: "/movies" },
                    { label: movie.title }
                ]}
            />

            {/* Hero / Backdrop */}
            <div className="relative h-[50vh] w-full">
                <ImageWithFallback
                    src={movie.backdrop_path}
                    alt={movie.title}
                    fill
                    className="object-cover opacity-50"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />

                <div className="container relative flex h-full items-end pb-10">
                    <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-8">
                        <div className="relative hidden h-[300px] w-[200px] overflow-hidden rounded-lg border md:block shadow-2xl">
                            <ImageWithFallback
                                src={movie.poster_path}
                                alt={movie.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-4">
                            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">{movie.title}</h1>
                            {movie.tagline && (
                                <p className="text-xl text-muted-foreground italic">{movie.tagline}</p>
                            )}
                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                                    <span className="font-medium text-foreground">{movie.vote_average.toFixed(1)}</span>
                                    <span>({movie.vote_count} votes)</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    <span>{movie.runtime} min</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    <span>{new Date(movie.release_date).getFullYear()}</span>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {movie.genres.map((genre) => (
                                    <Badge key={genre} variant="secondary">
                                        {genre}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container grid gap-10 py-8 md:grid-cols-[2fr_1fr]">
                <div className="space-y-8">
                    <section>
                        <h2 className="mb-4 text-2xl font-bold">Overview</h2>
                        <p className="text-lg leading-relaxed text-muted-foreground">
                            {movie.overview}
                        </p>
                    </section>

                    <Separator />

                    <section>
                        <h2 className="mb-4 text-2xl font-bold">Top Cast</h2>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                            {movie.cast.slice(0, 6).map((actor) => (
                                <div key={actor.name} className="flex items-center gap-3 rounded-lg border p-3 bg-card/50 backdrop-blur">
                                    <div className="h-10 w-10 overflow-hidden rounded-full bg-muted flex items-center justify-center">
                                        <span className="text-xs font-medium text-muted-foreground">
                                            {actor.name.split(' ').map(n => n[0]).join('')}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium leading-none">{actor.name}</p>
                                        <p className="text-xs text-muted-foreground">{actor.character}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="space-y-8">
                    <div className="rounded-lg border bg-card p-6 shadow-sm">
                        <h3 className="mb-4 font-semibold">Details</h3>
                        <dl className="space-y-4 text-sm">
                            <div>
                                <dt className="text-muted-foreground">Director</dt>
                                <dd className="font-medium">{movie.director}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground">Release Date</dt>
                                <dd className="font-medium">{new Date(movie.release_date).toLocaleDateString()}</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>

            {similarMovies.length > 0 && (
                <div className="border-t bg-muted/20 pt-8">
                    <MovieSection title="Similar Movies" movies={similarMovies} />
                </div>
            )}
        </div>
    )
}
