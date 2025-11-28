"use client"

import { useState } from 'react'
import { Filter, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { motion, AnimatePresence } from 'framer-motion'
import { FilterOptions } from '@/lib/search'

interface FilterPanelProps {
    availableGenres: string[]
    yearRange: [number, number]
    onFilterChange: (filters: Partial<FilterOptions>) => void
    onSortChange: (sortBy: FilterOptions['sortBy']) => void
}

export function FilterPanel({
    availableGenres,
    yearRange,
    onFilterChange,
    onSortChange
}: FilterPanelProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [selectedGenres, setSelectedGenres] = useState<string[]>([])
    const [sortBy, setSortBy] = useState<FilterOptions['sortBy']>('popularity')

    const handleGenreToggle = (genre: string) => {
        const newGenres = selectedGenres.includes(genre)
            ? selectedGenres.filter(g => g !== genre)
            : [...selectedGenres, genre]

        setSelectedGenres(newGenres)
        onFilterChange({ genres: newGenres })
    }

    const handleClearFilters = () => {
        setSelectedGenres([])
        setSortBy('popularity')
        onFilterChange({ genres: [] })
        onSortChange('popularity')
    }

    const handleSortChange = (value: FilterOptions['sortBy']) => {
        setSortBy(value)
        onSortChange(value)
    }

    const activeFilterCount = selectedGenres.length

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4 flex-wrap">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsOpen(!isOpen)}
                    className="gap-2"
                >
                    <Filter className="h-4 w-4" />
                    Filters
                    {activeFilterCount > 0 && (
                        <Badge variant="secondary" className="ml-1">
                            {activeFilterCount}
                        </Badge>
                    )}
                </Button>

                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Sort by:</span>
                    <Select value={sortBy} onValueChange={handleSortChange}>
                        <SelectTrigger className="w-[140px] h-9">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="popularity">Popularity</SelectItem>
                            <SelectItem value="rating">Rating</SelectItem>
                            <SelectItem value="year">Year</SelectItem>
                            <SelectItem value="title">Title</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {activeFilterCount > 0 && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleClearFilters}
                        className="gap-2"
                    >
                        <X className="h-4 w-4" />
                        Clear all
                    </Button>
                )}
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="border rounded-lg p-4 space-y-4 bg-card">
                            <div>
                                <h3 className="font-semibold mb-3">Genres</h3>
                                <div className="flex flex-wrap gap-2">
                                    {availableGenres.map((genre) => (
                                        <Badge
                                            key={genre}
                                            variant={selectedGenres.includes(genre) ? 'default' : 'outline'}
                                            className="cursor-pointer transition-all hover:scale-105"
                                            onClick={() => handleGenreToggle(genre)}
                                        >
                                            {genre}
                                            {selectedGenres.includes(genre) && (
                                                <X className="ml-1 h-3 w-3" />
                                            )}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {selectedGenres.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-muted-foreground">Active filters:</span>
                    {selectedGenres.map((genre) => (
                        <Badge
                            key={genre}
                            variant="secondary"
                            className="gap-1"
                        >
                            {genre}
                            <X
                                className="h-3 w-3 cursor-pointer hover:text-destructive"
                                onClick={() => handleGenreToggle(genre)}
                            />
                        </Badge>
                    ))}
                </div>
            )}
        </div>
    )
}
