import { PRODUCTS } from '../data';
import { Product } from '../types';
import ProductCard from '../ui/ProductCard';

const ProductGrid = () => {
  return (
    <section id="products" className="max-w-6xl mx-auto px-4 py-12">

      {/* Section Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-pink-400 text-sm font-medium tracking-widest uppercase mb-1">
            Official Store
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            新品上市 🌸
          </h2>
        </div>
        <a
          href="#"
          className="text-sm text-pink-600 font-medium hover:underline no-underline"
        >
          查看更多 →
        </a>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {PRODUCTS.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* View More Button */}
      <div className="text-center mt-10">
        <a
          href="#"
          className="inline-block px-10 py-3 rounded-full border-2 border-pink-600 text-pink-600 font-semibold text-sm hover:bg-pink-600 hover:text-white transition-all no-underline"
        >
          查看所有商品
        </a>
      </div>

    </section>
  );
};

export default ProductGrid;
