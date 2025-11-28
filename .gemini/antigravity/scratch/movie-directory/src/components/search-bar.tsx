"use client"

import { useState, useRef, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { Movie } from '@/lib/types'
import { useDebounce } from '@/hooks/use-debounce'
import { searchMovies } from '@/lib/search'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

interface SearchBarProps {
    movies: Movie[]
    onSearch?: (query: string) => void
}

export function SearchBar({ movies, onSearch }: SearchBarProps) {
    const [query, setQuery] = useState('')
    const [isFocused, setIsFocused] = useState(false)
    const debouncedQuery = useDebounce(query, 300)
    const [results, setResults] = useState<Movie[]>([])
    const searchRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (debouncedQuery.trim()) {
            const searchResults = searchMovies(movies, debouncedQuery)
            setResults(searchResults.slice(0, 5)) // Show top 5 results
            onSearch?.(debouncedQuery)
        } else {
            setResults([])
            onSearch?.('')
        }
    }, [debouncedQuery, movies, onSearch])

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsFocused(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleClear = () => {
        setQuery('')
        setResults([])
        onSearch?.('')
    }

    const showResults = isFocused && query.trim() && results.length > 0

    return (
        <div ref={searchRef} className="relative w-full max-w-md">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search movies..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    className="pl-10 pr-10"
                />
                {query && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleClear}
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
                    >
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>

            <AnimatePresence>
                {showResults && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full mt-2 w-full bg-popover border rounded-lg shadow-lg overflow-hidden z-50"
                    >
                        <div className="p-2 space-y-1">
                            {results.map((movie) => (
                                <Link
                                    key={movie.id}
                                    href={`/movies/${movie.id}`}
                                    onClick={() => {
                                        setIsFocused(false)
                                        setQuery('')
                                    }}
                                    className="block p-3 rounded-md hover:bg-accent transition-colors"
                                >
                                    <div className="font-medium text-sm">{movie.title}</div>
                                    <div className="text-xs text-muted-foreground">
                                        {new Date(movie.release_date).getFullYear()} • {movie.genres.slice(0, 2).join(', ')}
                                    </div>
                                </Link>
                            ))}
                        </div>
                        {results.length === 5 && (
                            <div className="p-2 border-t text-center">
                                <Link
                                    href={`/movies?search=${encodeURIComponent(query)}`}
                                    onClick={() => setIsFocused(false)}
                                    className="text-sm text-primary hover:underline"
                                >
                                    View all results
                                </Link>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
