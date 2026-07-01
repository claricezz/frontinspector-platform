export function PageBackground({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative min-h-screen overflow-hidden bg-background">
            <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
            <div className="absolute inset-0 bg-white/40 dark:bg-black/40" />
            <div className="relative z-10">{children}</div>
        </div>
    );
}