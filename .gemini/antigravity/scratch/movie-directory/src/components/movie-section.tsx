import { Movie } from "@/lib/types"
import { MovieCard } from "@/components/movie-card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

interface MovieSectionProps {
    title: string
    movies: Movie[]
}

export function MovieSection({ title, movies }: MovieSectionProps) {
    return (
        <section className="space-y-4 py-8">
            <div className="container">
                <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
            </div>
            <div className="container">
                <ScrollArea className="w-full whitespace-nowrap pb-4">
                    <div className="flex w-max space-x-4">
                        {movies.map((movie) => (
                            <div key={movie.id} className="w-[200px]">
                                <MovieCard movie={movie} />
                            </div>
                        ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                </ScrollArea>
            </div>
        </section>
    )
}
