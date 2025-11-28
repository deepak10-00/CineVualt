import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardFooter } from '@/components/ui/card'

export function MovieCardSkeleton() {
    return (
        <Card className="overflow-hidden h-full">
            <Skeleton className="aspect-[2/3] w-full" />
            <CardContent className="p-4">
                <Skeleton className="h-5 w-3/4 mb-2" />
                <div className="flex items-center gap-2">
                    <Skeleton className="h-4 w-12" />
                    <Skeleton className="h-4 w-12" />
                </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 gap-2">
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-20" />
            </CardFooter>
        </Card>
    )
}

export function HeroSkeleton() {
    return (
        <div className="relative h-[70vh] w-full overflow-hidden bg-muted">
            <div className="container relative flex h-full flex-col justify-end pb-20">
                <div className="max-w-2xl space-y-4">
                    <Skeleton className="h-16 w-3/4" />
                    <Skeleton className="h-24 w-full" />
                    <div className="flex gap-4 pt-4">
                        <Skeleton className="h-12 w-40" />
                        <Skeleton className="h-12 w-32" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export function MovieSectionSkeleton() {
    return (
        <section className="space-y-4 py-8">
            <div className="container">
                <Skeleton className="h-8 w-48" />
            </div>
            <div className="container">
                <div className="flex gap-4 overflow-hidden">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="w-[200px] flex-shrink-0">
                            <MovieCardSkeleton />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
