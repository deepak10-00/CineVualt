import Link from "next/link"
import { Play, Info } from "lucide-react"
import { Movie } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { ImageWithFallback } from "@/components/image-with-fallback"

interface HeroProps {
    movie: Movie
}

export function Hero({ movie }: HeroProps) {
    return (
        <div className="relative h-[70vh] w-full overflow-hidden">
            <div className="absolute inset-0">
                <ImageWithFallback
                    src={movie.backdrop_path}
                    alt={movie.title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
            </div>

            <div className="container relative flex h-full flex-col justify-end pb-20">
                <div className="max-w-2xl space-y-4">
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                        {movie.title}
                    </h1>
                    <p className="text-lg text-muted-foreground line-clamp-3 md:text-xl">
                        {movie.overview}
                    </p>
                    <div className="flex gap-4 pt-4">
                        <Button size="lg" className="gap-2">
                            <Play className="h-5 w-5 fill-current" />
                            Watch Trailer
                        </Button>
                        <Button size="lg" variant="secondary" className="gap-2" asChild>
                            <Link href={`/movies/${movie.id}`}>
                                <Info className="h-5 w-5" />
                                More Info
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
