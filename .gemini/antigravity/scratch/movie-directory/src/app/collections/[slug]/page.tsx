import { notFound } from "next/navigation"
import { getMovies } from "@/lib/movies"
import { MovieCard } from "@/components/movie-card"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { PageHeader } from "@/components/page-header"

interface CollectionPageProps {
    params: Promise<{
        slug: string
    }>
}

const collections: Record<string, { title: string; filter: (m: any) => boolean; description: string }> = {
    "top-rated": {
        title: "Top Rated Movies",
        description: "The highest-rated films according to our community",
        filter: (m) => m.vote_average >= 8.4,
    },
    "action-packed": {
        title: "Action Packed",
        description: "Explosive action movies that will keep you on the edge of your seat",
        filter: (m) => m.genres.includes("Action"),
    },
    "sci-fi-classics": {
        title: "Sci-Fi Classics",
        description: "Timeless science fiction films that defined the genre",
        filter: (m) => m.genres.includes("Science Fiction"),
    },
    "award-winners": {
        title: "Award Winners",
        description: "Critically acclaimed films that have won prestigious awards",
        filter: (m) => m.vote_average >= 8.5,
    },
}

export async function generateStaticParams() {
    return Object.keys(collections).map((slug) => ({ slug }))
}

export default async function CollectionPage({ params }: CollectionPageProps) {
    const { slug } = await params
    const collection = collections[slug]

    if (!collection) {
        notFound()
    }

    const allMovies = await getMovies()
    const movies = allMovies.filter(collection.filter)

    return (
        <div className="min-h-screen">
            <BreadcrumbNav
                items={[
                    { label: "Collections", href: "/collections/top-rated" },
                    { label: collection.title }
                ]}
            />

            <PageHeader
                title={collection.title}
                description={collection.description}
            />

            <div className="container py-8">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>

                {movies.length === 0 && (
                    <div className="text-center py-20 text-muted-foreground">
                        No movies found in this collection.
                    </div>
                )}
            </div>
        </div>
    )
}
