interface PageHeaderProps {
    title: string
    description?: string
    children?: React.ReactNode
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
    return (
        <div className="border-b bg-muted/40">
            <div className="container flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
                    {description && (
                        <p className="text-lg text-muted-foreground">{description}</p>
                    )}
                </div>
                {children && <div className="flex items-center gap-4">{children}</div>}
            </div>
        </div>
    )
}
