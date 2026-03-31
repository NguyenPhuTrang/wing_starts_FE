import { useState } from 'react';
import { PRODUCTS } from '../data';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [query, setQuery] = useState<string>('');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const navigate = useNavigate();

  const results: Product[] = query.length > 0
    ? PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.series.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelect = (id: number) => {
    setQuery('');
    setIsOpen(false);
    navigate(`/product/${id}`);
  };

  return (
    <div className="relative w-full max-w-md">

      {/* Input */}
      <div className="flex items-center bg-pink-50 rounded-full px-4 py-2 gap-2">
        <span className="text-pink-400 text-sm">🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 200)}
          placeholder="搜尋商品..."
          className="flex-1 bg-transparent text-sm text-gray-600 outline-none placeholder-pink-300"
        />
        {query && (
          <button
            onClick={() => { setQuery(''); setIsOpen(false); }}
            className="text-pink-300 hover:text-pink-600 bg-transparent border-0 cursor-pointer text-xs"
          >
            ✕
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && query.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg border border-pink-100 overflow-hidden z-50">
          {results.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-gray-400">
              找不到「{query}」相關商品
            </div>
          ) : (
            <ul className="list-none p-0 m-0">
              {results.map((product: Product) => (
                <li key={product.id}>
                  <button
                    onClick={() => handleSelect(product.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-pink-50 transition-colors bg-transparent border-0 cursor-pointer text-left"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: product.color }}
                    >
                      {product.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-700 truncate">{product.name}</p>
                      <p className="text-xs text-pink-400">{product.series}</p>
                    </div>
                    <span className="text-sm font-bold text-pink-600 flex-shrink-0">
                      NT${product.price.toLocaleString()}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

    </div>
  );
};

export default SearchBar;
