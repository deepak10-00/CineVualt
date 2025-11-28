import Image from "next/image";
import { getFeaturedMovies, getMovies } from "@/lib/movies"
import { Hero } from "@/components/hero"
import { MovieSection } from "@/components/movie-section"

export default async function Home() {
  const featuredMovies = await getFeaturedMovies()
  const allMovies = await getMovies()
  const trendingMovies = allMovies.slice(0, 5)
  const topRatedMovies = allMovies.sort((a, b) => b.vote_average - a.vote_average).slice(0, 5)
  const actionMovies = allMovies.filter(m => m.genres.includes("Action")).slice(0, 5)

  const heroMovie = featuredMovies[0] || allMovies[0]

  return (
    <div className="flex min-h-screen flex-col">
      {heroMovie && <Hero movie={heroMovie} />}
      <div className="space-y-4 pb-12">
        <MovieSection title="Trending Now" movies={trendingMovies} />
        <MovieSection title="Top Rated" movies={topRatedMovies} />
        {actionMovies.length > 0 && (
          <MovieSection title="Action Movies" movies={actionMovies} />
        )}
      </div>
    </div>
  )
}
