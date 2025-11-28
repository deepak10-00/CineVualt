"use client"

import { useState } from 'react'
import Link from "next/link"
import { Star, Heart } from "lucide-react"
import { Movie } from "@/lib/types"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ImageWithFallback } from "@/components/image-with-fallback"
import { motion } from 'framer-motion'
import { fadeInScale } from '@/lib/animations'
import { useLocalStorage } from '@/hooks/use-local-storage'
import { toast } from 'sonner'

interface MovieCardProps {
    movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
    const [favorites, setFavorites] = useLocalStorage<number[]>('movie-favorites', [])
    const [isHovered, setIsHovered] = useState(false)
    const isFavorite = favorites.includes(movie.id)

    const toggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()

        if (isFavorite) {
            setFavorites(favorites.filter(id => id !== movie.id))
            toast.success(`Removed ${movie.title} from favorites`)
        } else {
            setFavorites([...favorites, movie.id])
            toast.success(`Added ${movie.title} to favorites`)
        }
    }

    return (
        <Link href={`/movies/${movie.id}`} className="group">
            <motion.div
                variants={fadeInScale}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
            >
                <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-2xl border bg-card/50 backdrop-blur relative">
                    <div className="aspect-[2/3] relative overflow-hidden">
                        <ImageWithFallback
                            src={movie.poster_path}
                            alt={movie.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                        />
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: isHovered ? 1 : 0 }}
                            transition={{ duration: 0.3 }}
                        />
                        <motion.div
                            className="absolute top-2 right-2"
                            initial={{ scale: 0 }}
                            animate={{ scale: isHovered ? 1 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Button
                                size="icon"
                                variant={isFavorite ? "default" : "secondary"}
                                className="rounded-full h-8 w-8"
                                onClick={toggleFavorite}
                            >
                                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                            </Button>
                        </motion.div>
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
            </motion.div>
        </Link>
    )
}
