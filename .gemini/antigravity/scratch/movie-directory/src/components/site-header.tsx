"use client"

import Link from "next/link"
import { Film, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useState, useEffect } from "react"
import { SearchBar } from "@/components/search-bar"
import { getMovies } from "@/lib/movies"
import { Movie } from "@/lib/types"

export function SiteHeader() {
    const [isOpen, setIsOpen] = useState(false)
    const [movies, setMovies] = useState<Movie[]>([])

    useEffect(() => {
        getMovies().then(setMovies)
    }, [])

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between gap-4">
                <div className="flex items-center gap-6 md:gap-10">
                    <Link href="/" className="flex items-center space-x-2">
                        <Film className="h-6 w-6" />
                        <span className="font-bold inline-block">CineVault</span>
                    </Link>
                    <nav className="hidden md:flex gap-6">
                        <Link
                            href="/movies"
                            className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                            Movies
                        </Link>
                        <Link
                            href="/movies?sort=rating"
                            className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                            Top Rated
                        </Link>
                    </nav>
                </div>

                <div className="flex flex-1 items-center justify-end gap-4">
                    <div className="hidden md:block w-full max-w-sm">
                        <SearchBar movies={movies} />
                    </div>

                    <ThemeToggle />

                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <nav className="flex flex-col gap-4 mt-8">
                                <Link
                                    href="/movies"
                                    className="text-lg font-medium"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Movies
                                </Link>
                                <Link
                                    href="/movies?sort=rating"
                                    className="text-lg font-medium"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Top Rated
                                </Link>
                                <div className="pt-4">
                                    <SearchBar movies={movies} />
                                </div>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    )
}

