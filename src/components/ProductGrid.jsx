import ProductCard from './ProductCard';
import LoadingSpinner from './LoadingSpinner';

export default function ProductGrid({ products, loading, error, onRetry }) {
  if (loading) return <LoadingSpinner count={8} />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-40 text-center">
        <h3 className="font-serif text-xl text-[#1A1A1A] mb-3">Something went wrong</h3>
        <p className="text-sm text-[#1A1A1A]/50 mb-10 max-w-sm font-light">{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-10 py-4 bg-[#1A1A1A] text-white text-[10px] font-medium tracking-[0.18em] uppercase hover:bg-[#2D2A26] transition-colors duration-300"
          >
            Try Again
          </button>
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-40 text-center">
        <h3 className="font-serif text-xl text-[#1A1A1A] mb-3">No products found</h3>
        <p className="text-sm text-[#1A1A1A]/50 font-light">Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12 sm:gap-x-8 lg:gap-x-12 lg:gap-y-16">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
