"use client"

import { useState } from 'react'
import { Play, Heart, Share2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TrailerModal } from "@/components/trailer-modal"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { toast } from "sonner"
import { Movie } from "@/lib/types"

interface MovieActionsProps {
    movie: Movie
}

export function MovieActions({ movie }: MovieActionsProps) {
    const [showTrailer, setShowTrailer] = useState(false)
    const [favorites, setFavorites] = useLocalStorage<number[]>('movie-favorites', [])
    const isFavorite = favorites.includes(movie.id)

    const toggleFavorite = () => {
        if (isFavorite) {
            setFavorites(favorites.filter(id => id !== movie.id))
            toast.success(`Removed ${movie.title} from favorites`)
        } else {
            setFavorites([...favorites, movie.id])
            toast.success(`Added ${movie.title} to favorites`)
        }
    }

    const handleShare = async () => {
        const url = window.location.href

        if (navigator.share) {
            try {
                await navigator.share({
                    title: movie.title,
                    text: `Check out ${movie.title} on CineVault!`,
                    url
                })
            } catch (err) {
                // Ignore abort errors
                console.log('Share aborted')
            }
        } else {
            await navigator.clipboard.writeText(url)
            toast.success("Link copied to clipboard")
        }
    }

    return (
        <>
            <div className="flex flex-wrap gap-4 pt-4">
                <Button
                    size="lg"
                    className="gap-2 hover:scale-105 transition-transform"
                    onClick={() => setShowTrailer(true)}
                >
                    <Play className="h-5 w-5 fill-current" />
                    Watch Trailer
                </Button>

                <Button
                    size="lg"
                    variant={isFavorite ? "secondary" : "outline"}
                    className="gap-2 hover:scale-105 transition-transform"
                    onClick={toggleFavorite}
                >
                    <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current text-red-500' : ''}`} />
                    {isFavorite ? 'Favorited' : 'Add to Favorites'}
                </Button>

                <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 hover:scale-105 transition-transform"
                    onClick={handleShare}
                >
                    <Share2 className="h-5 w-5" />
                    Share
                </Button>
            </div>

            <TrailerModal
                isOpen={showTrailer}
                onClose={() => setShowTrailer(false)}
                movieTitle={movie.title}
            />
        </>
    )
}
