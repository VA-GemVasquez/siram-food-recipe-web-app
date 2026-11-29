export default function Loading({ message = 'Loading...', count = 6 }) {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="bg-soft-white border border-cream-300 rounded-md overflow-hidden shadow-warm"
            aria-hidden="true"
          >
            {/* Card image skeleton */}
            <div className="h-44 skeleton-shimmer" />

            {/* Card content skeleton */}
            <div className="p-4 space-y-2.5">
              <div className="h-2.5 w-16 rounded skeleton-shimmer" />
              <div className="h-4 w-3/4 rounded skeleton-shimmer" />
              <div className="space-y-1.5 pt-1">
                <div className="h-3 w-full rounded skeleton-shimmer" />
                <div className="h-3 w-2/3 rounded skeleton-shimmer" />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <div className="h-3 w-14 rounded skeleton-shimmer" />
                <div className="h-3 w-16 rounded skeleton-shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>
      {message && (
        <p className="sr-only">{message}</p>
      )}
    </div>
  );
}
