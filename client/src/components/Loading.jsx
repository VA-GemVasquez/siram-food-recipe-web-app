export default function Loading({ message = 'Loading...' }) {
  return (
    <div className="py-16 px-4">
      <div className="max-w-sm mx-auto space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex gap-4 animate-pulse">
            <div className="w-24 h-20 rounded bg-stone-100 flex-shrink-0" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-3 bg-stone-100 rounded w-3/4" />
              <div className="h-3 bg-stone-100 rounded w-1/2" />
              <div className="h-3 bg-stone-100 rounded w-1/3" />
            </div>
          </div>
        ))}
        <p className="text-siram-muted text-xs pt-2">{message}</p>
      </div>
    </div>
  );
}
