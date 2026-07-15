export default function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-edge/50 ${className}`} />;
}

export function PageSkeleton() {
  return (
    <div className="pt-16 section-pad">
      <div className="container-x space-y-6">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-4 w-full max-w-lg" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 pt-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
