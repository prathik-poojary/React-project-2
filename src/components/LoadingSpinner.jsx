export default function LoadingSpinner({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 sm:gap-x-8 lg:gap-x-12 lg:gap-y-16">
      {[...Array(count)].map((_, i) => (
        <div key={i}>
          <div className="aspect-[3/4] animate-shimmer" />
          <div className="pt-5 space-y-2.5">
            <div className="h-3 w-3/4 animate-shimmer rounded-sm" />
            <div className="h-3 w-1/3 animate-shimmer rounded-sm" />
          </div>
        </div>
      ))}
    </div>
  );
}
