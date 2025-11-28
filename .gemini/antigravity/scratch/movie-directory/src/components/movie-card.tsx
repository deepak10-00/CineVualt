import Link from "next/link"
import { Star } from "lucide-react"
import { Movie } from "@/lib/types"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ImageWithFallback } from "@/components/image-with-fallback"

interface MovieCardProps {
    movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
    return (
        <Link href={`/movies/${movie.id}`} className="group">
            <Card className="overflow-hidden h-full transition-all duration-300 hover:scale-[1.03] hover:shadow-xl border bg-card/50 backdrop-blur">
                <div className="aspect-[2/3] relative overflow-hidden">
                    <ImageWithFallback
                        src={movie.poster_path}
                        alt={movie.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-4">
                    <h3 className="font-semibold leading-none tracking-tight line-clamp-1 group-hover:text-primary transition-colors">
                        {movie.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                        <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                        <span className="font-medium">{movie.vote_average.toFixed(1)}</span>
                        <span>•</span>
                        <span>{new Date(movie.release_date).getFullYear()}</span>
                    </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 gap-2 flex-wrap">
                    {movie.genres.slice(0, 2).map((genre) => (
                        <Badge key={genre} variant="secondary" className="text-xs">
                            {genre}
                        </Badge>
                    ))}
                </CardFooter>
            </Card>
        </Link>
    )
}
