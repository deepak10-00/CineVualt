"use client"

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { motion, AnimatePresence } from 'framer-motion'
import { modalAnimation, backdropAnimation } from '@/lib/animations'

interface TrailerModalProps {
    isOpen: boolean
    onClose: () => void
    movieTitle: string
    trailerUrl?: string
}

export function TrailerModal({ isOpen, onClose, movieTitle, trailerUrl }: TrailerModalProps) {
    // Close on ESC key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        if (isOpen) {
            document.addEventListener('keydown', handleEsc)
            return () => document.removeEventListener('keydown', handleEsc)
        }
    }, [isOpen, onClose])

    // For demo purposes, we'll show a placeholder message
    // In production, you would integrate with YouTube or another video service
    const embedUrl = trailerUrl || `https://www.youtube.com/embed/dQw4w9WgXcQ`

    return (
        <AnimatePresence>
            {isOpen && (
                <Dialog open={isOpen} onOpenChange={onClose}>
                    <DialogContent className="max-w-4xl p-0 overflow-hidden">
                        <motion.div
                            variants={modalAnimation}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="relative"
                        >
                            <div className="absolute top-4 right-4 z-10">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={onClose}
                                    className="rounded-full bg-background/80 backdrop-blur hover:bg-background"
                                >
                                    <X className="h-5 w-5" />
                                </Button>
                            </div>

                            <div className="aspect-video bg-black">
                                <iframe
                                    src={embedUrl}
                                    title={`${movieTitle} Trailer`}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    className="w-full h-full"
                                />
                            </div>

                            <div className="p-6 bg-card">
                                <h3 className="text-xl font-semibold">{movieTitle} - Trailer</h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Press ESC or click outside to close
                                </p>
                            </div>
                        </motion.div>
                    </DialogContent>
                </Dialog>
            )}
        </AnimatePresence>
    )
}
