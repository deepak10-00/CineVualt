import Link from "next/link"
import { Film, Github, Twitter, Heart } from "lucide-react"

export function SiteFooter() {
    return (
        <footer className="border-t bg-gradient-to-b from-background to-muted/20">
            <div className="container py-12 md:py-16">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center space-x-2 group">
                            <Film className="h-6 w-6 text-primary transition-transform group-hover:scale-110" />
                            <span className="font-bold text-xl bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                                CineVault
                            </span>
                        </Link>
                        <p className="text-sm text-muted-foreground">
                            Your ultimate destination for discovering and exploring amazing movies.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold">Explore</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/movies" className="text-muted-foreground hover:text-primary transition-colors">
                                    All Movies
                                </Link>
                            </li>
                            <li>
                                <Link href="/collections/top-rated" className="text-muted-foreground hover:text-primary transition-colors">
                                    Top Rated
                                </Link>
                            </li>
                            <li>
                                <Link href="/collections/action-packed" className="text-muted-foreground hover:text-primary transition-colors">
                                    Action Movies
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold">Collections</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/collections/sci-fi-classics" className="text-muted-foreground hover:text-primary transition-colors">
                                    Sci-Fi Classics
                                </Link>
                            </li>
                            <li>
                                <Link href="/collections/award-winners" className="text-muted-foreground hover:text-primary transition-colors">
                                    Award Winners
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold">Connect</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Github className="h-5 w-5" />
                                <span className="sr-only">GitHub</span>
                            </a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                        © 2024 CineVault. All rights reserved.
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                        Made with <Heart className="h-4 w-4 text-red-500 fill-current" /> for movie lovers
                    </p>
                </div>
            </div>
        </footer>
    )
}
