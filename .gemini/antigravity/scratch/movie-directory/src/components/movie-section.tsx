"use client"

import { Movie } from "@/lib/types"
import { MovieCard } from "@/components/movie-card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '@/hooks/use-intersection-observer'
import { staggerContainer, fadeInUp } from '@/lib/animations'

interface MovieSectionProps {
    title: string
    movies: Movie[]
}

export function MovieSection({ title, movies }: MovieSectionProps) {
    const [ref, isVisible] = useIntersectionObserver({
        threshold: 0.1,
        freezeOnceVisible: true
    })

    return (
        <motion.section
            ref={ref}
            className="space-y-4 py-8"
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            variants={staggerContainer}
        >
            <div className="container">
                <motion.h2
                    className="text-2xl font-bold tracking-tight"
                    variants={fadeInUp}
                >
                    {title}
                </motion.h2>
            </div>
            <div className="container">
                <ScrollArea className="w-full whitespace-nowrap pb-4">
                    <motion.div
                        className="flex w-max space-x-4"
                        variants={staggerContainer}
                    >
                        {movies.map((movie) => (
                            <motion.div
                                key={movie.id}
                                className="w-[200px]"
                                variants={fadeInUp}
                            >
                                <MovieCard movie={movie} />
                            </motion.div>
                        ))}
                    </motion.div>
                    <ScrollBar orientation="horizontal" />
                </ScrollArea>
            </div>
        </motion.section>
    )
}
