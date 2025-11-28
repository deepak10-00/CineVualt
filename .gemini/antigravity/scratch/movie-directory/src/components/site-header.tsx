import Link from "next/link"
import { Film, Sparkles } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-background via-background/95 to-background backdrop-blur-xl supports-[backdrop-filter]:bg-background/80">
            <div className="container flex h-16 items-center">
                <div className="mr-4 flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2 group">
                        <div className="relative">
                            <Film className="h-6 w-6 text-primary transition-transform group-hover:scale-110" />
                            <Sparkles className="h-3 w-3 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
                        </div>
                        <span className="hidden font-bold text-xl bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent sm:inline-block">
                            CineVault
                        </span>
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        <Link
                            href="/movies"
                            className="transition-colors hover:text-primary text-foreground/80 relative group"
                        >
                            Movies
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                        </Link>
                        <Link
                            href="/collections/top-rated"
                            className="transition-colors hover:text-primary text-foreground/80 relative group"
                        >
                            Collections
                            <span className="absolute -bottom-1 left-0 w-0.5 bg-primary transition-all group-hover:w-full"></span>
                        </Link>
                    </nav>
                </div>
                <div className="flex flex-1 items-center justify-end space-x-2">
                    <nav className="flex items-center space-x-2">
                        <ThemeToggle />
                    </nav>
                </div>
            </div>
        </header>
    )
}
