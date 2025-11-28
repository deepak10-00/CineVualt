"use client"

import { useState } from 'react'
import Link from "next/link"
import { Play, Info } from "lucide-react"
import { Movie } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { ImageWithFallback } from "@/components/image-with-fallback"
import { TrailerModal } from "@/components/trailer-modal"
import { motion, useScroll, useTransform } from 'framer-motion'
import { heroAnimation, textStagger, textChild } from '@/lib/animations'

interface HeroProps {
    movie: Movie
}

export function Hero({ movie }: HeroProps) {
    const [showTrailer, setShowTrailer] = useState(false)
    const { scrollY } = useScroll()
    const y = useTransform(scrollY, [0, 500], [0, 150])
    const opacity = useTransform(scrollY, [0, 300], [1, 0])

    return (
        <>
            <motion.div
                className="relative h-[70vh] w-full overflow-hidden"
                initial="hidden"
                animate="visible"
                variants={heroAnimation}
            >
                <motion.div
                    className="absolute inset-0"
                    style={{ y }}
                >
                    <ImageWithFallback
                        src={movie.backdrop_path}
                        alt={movie.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
                </motion.div>

                <motion.div
                    className="container relative flex h-full flex-col justify-end pb-20"
                    style={{ opacity }}
                >
                    <motion.div
                        className="max-w-2xl space-y-4"
                        variants={textStagger}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.h1
                            className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl"
                            variants={textChild}
                        >
                            {movie.title}
                        </motion.h1>
                        <motion.p
                            className="text-lg text-muted-foreground line-clamp-3 md:text-xl"
                            variants={textChild}
                        >
                            {movie.overview}
                        </motion.p>
                        <motion.div
                            className="flex gap-4 pt-4"
                            variants={textChild}
                        >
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
                                variant="secondary"
                                className="gap-2 hover:scale-105 transition-transform"
                                asChild
                            >
                                <Link href={`/movies/${movie.id}`}>
                                    <Info className="h-5 w-5" />
                                    More Info
                                </Link>
                            </Button>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>

            <TrailerModal
                isOpen={showTrailer}
                onClose={() => setShowTrailer(false)}
                movieTitle={movie.title}
            />
        </>
    )
}
