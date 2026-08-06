export function PageBackground({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="absolute inset-0 bg-hero" />

      <div
        aria-hidden
        className="absolute inset-0 bg-grid"
      />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}