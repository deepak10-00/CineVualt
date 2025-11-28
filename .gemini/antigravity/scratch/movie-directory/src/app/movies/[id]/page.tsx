import { notFound } from "next/navigation"
import { Calendar, Clock, Star } from "lucide-react"
import { getMovieById, getSimilarMovies } from "@/lib/movies"
import { MovieSection } from "@/components/movie-section"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ImageWithFallback } from "@/components/image-with-fallback"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { MovieActions } from "@/components/movie-actions"

interface MoviePageProps {
    params: Promise<{
        id: string
    }>
}

export async function generateStaticParams() {
    return []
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
            <div className="relative h-[60vh] w-full">
                <ImageWithFallback
                    src={movie.backdrop_path}
                    alt={movie.title}
                    fill
                    className="object-cover opacity-40"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />

                <div className="container relative flex h-full items-end pb-10">
                    <div className="flex flex-col gap-6 md:flex-row md:items-end md:gap-8 w-full">
                        <div className="relative hidden h-[400px] w-[270px] overflow-hidden rounded-xl border-2 border-white/10 md:block shadow-2xl shadow-black/50 rotate-1 hover:rotate-0 transition-transform duration-500">
                            <ImageWithFallback
                                src={movie.poster_path}
                                alt={movie.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-4 flex-1">
                            <div className="space-y-2">
                                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-balance">
                                    {movie.title}
                                </h1>
                                {movie.tagline && (
                                    <p className="text-xl text-muted-foreground italic font-light">
                                        "{movie.tagline}"
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1 rounded-full backdrop-blur">
                                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                                    <span className="font-bold text-foreground">{movie.vote_average.toFixed(1)}</span>
                                    <span>({movie.vote_count} votes)</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    <span>{movie.runtime} min</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>{new Date(movie.release_date).getFullYear()}</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {movie.genres.map((genre) => (
                                    <Badge key={genre} variant="outline" className="text-sm px-3 py-1 border-white/20">
                                        {genre}
                                    </Badge>
                                ))}
                            </div>

                            <MovieActions movie={movie} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="container grid gap-12 py-12 md:grid-cols-[2fr_1fr]">
                <div className="space-y-10">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            Overview
                        </h2>
                        <p className="text-lg leading-relaxed text-muted-foreground">
                            {movie.overview}
                        </p>
                    </section>

                    <Separator className="bg-border/50" />

                    <section className="space-y-6">
                        <h2 className="text-2xl font-bold">Top Cast</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {movie.cast.slice(0, 6).map((actor) => (
                                <div key={actor.name} className="flex items-center gap-4 rounded-xl border border-white/5 p-4 bg-card/30 hover:bg-card/50 transition-colors">
                                    <div className="h-12 w-12 overflow-hidden rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-white/10">
                                        <span className="text-sm font-bold text-primary">
                                            {actor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-semibold leading-none mb-1">{actor.name}</p>
                                        <p className="text-sm text-muted-foreground">{actor.character}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="space-y-8">
                    <div className="rounded-xl border bg-card/50 p-6 shadow-sm backdrop-blur-sm sticky top-24">
                        <h3 className="mb-6 font-semibold text-lg border-b pb-2">Movie Info</h3>
                        <dl className="space-y-6 text-sm">
                            <div>
                                <dt className="text-muted-foreground mb-1">Director</dt>
                                <dd className="font-medium text-base">{movie.director}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground mb-1">Release Date</dt>
                                <dd className="font-medium text-base">{new Date(movie.release_date).toLocaleDateString(undefined, { dateStyle: 'long' })}</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground mb-1">Original Language</dt>
                                <dd className="font-medium text-base">English</dd>
                            </div>
                            <div>
                                <dt className="text-muted-foreground mb-1">Status</dt>
                                <dd className="font-medium text-base">Released</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>

            {similarMovies.length > 0 && (
                <div className="border-t bg-muted/10 py-12">
                    <MovieSection title="You Might Also Like" movies={similarMovies} />
                </div>
            )}
        </div>
    )
}
