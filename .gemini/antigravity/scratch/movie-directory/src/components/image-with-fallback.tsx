"use client"

import Image from "next/image"
import { useState } from "react"
import { Film } from "lucide-react"

interface ImageWithFallbackProps {
    src: string
    alt: string
    fill?: boolean
    width?: number
    height?: number
    className?: string
    priority?: boolean
    sizes?: string
}

export function ImageWithFallback({
    src,
    alt,
    fill,
    width,
    height,
    className,
    priority,
    sizes,
}: ImageWithFallbackProps) {
    const [error, setError] = useState(false)

    if (error) {
        return (
            <div className={`flex items-center justify-center bg-muted ${className || ""}`}>
                <Film className="h-12 w-12 text-muted-foreground/50" />
            </div>
        )
    }

    return (
        <Image
            src={src}
            alt={alt}
            fill={fill}
            width={width}
            height={height}
            className={className}
            priority={priority}
            sizes={sizes}
            onError={() => setError(true)}
        />
    )
}
