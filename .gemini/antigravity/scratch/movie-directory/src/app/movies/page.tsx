"use client"

import { useState, useEffect } from 'react'
import { getMovies } from "@/lib/movies"
import { MovieCard } from "@/components/movie-card"
import { SearchBar } from "@/components/search-bar"
import { FilterPanel } from "@/components/filter-panel"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { PageHeader } from "@/components/page-header"
import { searchMovies, filterMovies, sortMovies, getAllGenres, getYearRange, FilterOptions } from "@/lib/search"
import { Movie } from "@/lib/types"
import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/animations'

export default function MoviesPage() {
    const [allMovies, setAllMovies] = useState<Movie[]>([])
    const [displayedMovies, setDisplayedMovies] = useState<Movie[]>([])
    const [searchQuery, setSearchQuery] = useState('')
    const [filters, setFilters] = useState<Partial<FilterOptions>>({})
    const [sortBy, setSortBy] = useState<FilterOptions['sortBy']>('popularity')
    const [availableGenres, setAvailableGenres] = useState<string[]>([])
    const [yearRange, setYearRange] = useState<[number, number]>([1990, 2024])

    useEffect(() => {
        async function loadMovies() {
            const movies = await getMovies()
            setAllMovies(movies)
            setDisplayedMovies(movies)
            setAvailableGenres(getAllGenres(movies))
            setYearRange(getYearRange(movies))
        }
        loadMovies()
    }, [])

    useEffect(() => {
        let result = allMovies

        // Apply search
        if (searchQuery) {
            result = searchMovies(result, searchQuery)
        }

        // Apply filters
        if (filters.genres && filters.genres.length > 0) {
            result = filterMovies(result, filters)
        }

        // Apply sorting
        result = sortMovies(result, sortBy)

        setDisplayedMovies(result)
    }, [searchQuery, filters, sortBy, allMovies])

    const handleSearch = (query: string) => {
        setSearchQuery(query)
    }

    const handleFilterChange = (newFilters: Partial<FilterOptions>) => {
        setFilters(prev => ({ ...prev, ...newFilters }))
    }

    const handleSortChange = (newSortBy: FilterOptions['sortBy']) => {
        setSortBy(newSortBy)
    }

    return (
        <div className="min-h-screen">
            <BreadcrumbNav items={[{ label: "Movies" }]} />

            <PageHeader
                title="All Movies"
                description={`Explore our complete collection of ${allMovies.length} movies`}
            >
                <SearchBar movies={allMovies} onSearch={handleSearch} />
            </PageHeader>

            <div className="container py-8 space-y-8">
                <FilterPanel
                    availableGenres={availableGenres}
                    yearRange={yearRange}
                    onFilterChange={handleFilterChange}
                    onSortChange={handleSortChange}
                />

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
                >
                    {displayedMovies.map((movie) => (
                        <motion.div key={movie.id} variants={fadeInUp}>
                            <MovieCard movie={movie} />
                        </motion.div>
                    ))}
                </motion.div>

                {displayedMovies.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-20 text-muted-foreground"
                    >
                        <p className="text-lg font-medium">No movies found</p>
                        {searchQuery && (
                            <p className="text-sm mt-2">
                                Try searching with different keywords or adjusting your filters
                            </p>
                        )}
                    </motion.div>
                )}

                {displayedMovies.length > 0 && (
                    <div className="text-center text-sm text-muted-foreground">
                        Showing {displayedMovies.length} of {allMovies.length} movies
                    </div>
                )}
            </div>
        </div>
    )
}
