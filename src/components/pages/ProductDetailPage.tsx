import { useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = PRODUCTS.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-96 text-center px-4">
        <div className="text-6xl mb-4">😢</div>
        <h2 className="text-xl font-bold text-gray-700 mb-2">找不到商品</h2>
        <p className="text-gray-400 text-sm mb-6">此商品不存在或已下架</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-pink-600 text-white rounded-full border-0 cursor-pointer hover:bg-pink-700"
        >
          回首頁
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <button onClick={() => navigate('/')} className="hover:text-pink-600 bg-transparent border-0 cursor-pointer p-0">
          首頁
        </button>
        <span>/</span>
        <span className="text-pink-600">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Product Image */}
        <div
          className="rounded-3xl flex items-center justify-center"
          style={{ background: product.color, minHeight: '400px' }}
        >
          <span className="text-9xl">{product.icon}</span>
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">

          {/* Series Badge */}
          <span className="inline-block bg-pink-100 text-pink-600 text-xs font-medium px-3 py-1 rounded-full w-fit mb-3">
            {product.series}
          </span>

          {/* Badge */}
          {product.badge && (
            <span className="inline-block bg-pink-600 text-white text-xs font-medium px-3 py-1 rounded-full w-fit mb-3">
              {product.badge}
            </span>
          )}

          {/* Name */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 leading-snug">
            {product.name}
          </h1>

          {/* Price */}
          <p className="text-3xl font-bold text-pink-600 mb-6">
            NT${product.price.toLocaleString()}
          </p>

          {/* Divider */}
          <div className="border-t border-pink-100 mb-6" />

          {/* Description */}
          <div className="bg-pink-50 rounded-2xl p-4 mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">商品說明</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Wing Stars 官方授權商品，品質保證。本商品為限量發售，售完即止。
              購買後將於 7-14 個工作天內出貨。
            </p>
          </div>

          {/* Buttons */}
          {product.status === 'add' && (
            <div className="flex gap-3">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 py-3 bg-pink-600 text-white font-semibold rounded-full border-0 cursor-pointer hover:bg-pink-700 transition-colors"
              >
                加入購物車 🛒
              </button>
              <button
                onClick={() => addToCart(product)}
                className="flex-1 py-3 bg-white text-pink-600 font-semibold rounded-full border-2 border-pink-600 cursor-pointer hover:bg-pink-50 transition-colors"
              >
                立即購買
              </button>
            </div>
          )}

          {product.status === 'sold' && (
            <button disabled className="w-full py-3 bg-gray-100 text-gray-400 font-semibold rounded-full border-0 cursor-not-allowed">
              售完
            </button>
          )}

          {product.status === 'soldout' && (
            <button disabled className="w-full py-3 bg-pink-50 text-pink-300 font-semibold rounded-full border-0 cursor-not-allowed">
              販售結束
            </button>
          )}

          {/* Back Button */}
          <button
            onClick={() => navigate('/')}
            className="mt-4 text-sm text-gray-400 hover:text-pink-600 bg-transparent border-0 cursor-pointer text-left"
          >
            ← 繼續購物
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
