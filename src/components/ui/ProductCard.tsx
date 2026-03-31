import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const renderButton = () => {
    if (product.status === 'sold') {
      return (
        <button
          disabled
          className="w-full py-2 rounded-xl text-sm font-medium bg-gray-100 text-gray-400 cursor-not-allowed"
        >
          售完
        </button>
      );
    }
    if (product.status === 'soldout') {
      return (
        <button
          disabled
          className="w-full py-2 rounded-xl text-sm font-medium bg-pink-50 text-pink-300 cursor-not-allowed"
        >
          販售結束
        </button>
      );
    }
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          addToCart(product);
        }}
        className="w-full py-2 rounded-xl text-sm font-medium bg-pink-600 text-white hover:bg-pink-700 transition-colors cursor-pointer border-0"
      >
        加入購物車
      </button>
    );
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group cursor-pointer animate-fadeInUp"
      onClick={() => navigate(`/product/${product.id}`)}
    >

      {/* Product Image */}
      <div
        className="relative w-full flex items-center justify-center"
        style={{ background: product.color, aspectRatio: '1' }}
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: 'rgba(255,255,255,0.15)' }}
        />
        <span className="text-5xl">{product.icon}</span>

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-pink-600 text-white text-xs px-2 py-1 rounded-full font-medium">
            {product.badge}
          </span>
        )}

        {/* Sold overlay */}
        {product.status === 'sold' && (
          <div className="absolute inset-0 bg-white bg-opacity-60 flex items-center justify-center">
            <span className="text-gray-500 font-bold text-lg">售完</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-xs text-pink-400 font-medium mb-1">{product.series}</p>
        <h3 className="text-sm font-semibold text-gray-700 mb-2 line-clamp-2 leading-snug">
          {product.name}
        </h3>
        <p className="text-pink-600 font-bold text-base mb-3">
          NT${product.price.toLocaleString()}
        </p>
        {renderButton()}
      </div>

    </div>
  );
};

export default ProductCard;
