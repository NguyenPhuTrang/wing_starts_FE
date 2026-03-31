import { useCart } from '../context/CartContext';
import { CartItem } from '../types';

const CartSidebar = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-40 z-50"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Sidebar */}
      <div className="fixed top-0 right-0 h-full w-full md:w-96 bg-white z-50 shadow-2xl flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-pink-100">
          <h2 className="font-bold text-lg text-gray-800">
            🛒 購物車 ({cartItems.length})
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-gray-400 hover:text-gray-600 text-xl bg-transparent border-0 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-gray-400 text-sm">你的購物車是空的</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-4 px-6 py-2 bg-pink-600 text-white rounded-full text-sm border-0 cursor-pointer hover:bg-pink-700"
              >
                繼續購物
              </button>
            </div>
          ) : (
            <ul className="space-y-4 list-none p-0 m-0">
              {cartItems.map((item: CartItem) => (
                <li key={item.id} className="flex items-center gap-4 bg-pink-50 rounded-2xl p-3">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {item.icon}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">{item.name}</p>
                    <p className="text-pink-600 font-bold text-sm mt-1">
                      NT${item.price.toLocaleString()}
                    </p>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-full bg-white border border-pink-200 text-pink-600 flex items-center justify-center cursor-pointer text-sm hover:bg-pink-600 hover:text-white transition-all"
                    >
                      −
                    </button>
                    <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-full bg-white border border-pink-200 text-pink-600 flex items-center justify-center cursor-pointer text-sm hover:bg-pink-600 hover:text-white transition-all"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-300 hover:text-red-400 bg-transparent border-0 cursor-pointer text-lg flex-shrink-0"
                  >
                    🗑
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-pink-100 px-6 py-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600 font-medium">總計</span>
              <span className="text-pink-600 font-bold text-xl">
                NT${cartTotal.toLocaleString()}
              </span>
            </div>
            <button className="w-full py-3 bg-pink-600 text-white font-semibold rounded-full border-0 cursor-pointer hover:bg-pink-700 transition-colors text-sm">
              結帳 →
            </button>
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-full py-2 mt-2 text-pink-600 font-medium text-sm bg-transparent border-0 cursor-pointer hover:underline"
            >
              繼續購物
            </button>
          </div>
        )}

      </div>
    </>
  );
};

export default CartSidebar;
