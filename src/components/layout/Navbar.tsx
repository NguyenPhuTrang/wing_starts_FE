import { useState } from 'react';
import { NAV_ITEMS } from '../data';
import { NavItem } from '../types';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../ui/SearchBar';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const { cartCount, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-pink-100 shadow-sm">

      {/* Announcement Bar */}
      <div className="bg-pink-600 text-white text-center py-2 text-xs tracking-wide">
        🌸 Miễn phí vận chuyển cho đơn hàng từ NT$1,500 ✨
      </div>

      {/* Main Bar */}
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2 no-underline flex-shrink-0">
          <span className="text-2xl">⭐</span>
          <span className="font-bold text-xl text-pink-600">Stars House</span>
        </a>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 justify-center px-6">
          <SearchBar />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0 flex-shrink-0">
          {NAV_ITEMS.map((item: NavItem) => (
            <li
              key={item.label}
              className="relative list-none"
              onMouseEnter={() => {
                if (item.sub && item.sub.length > 0) {
                  setActiveDropdown(item.label);
                }
              }}
              onMouseLeave={() => {
                setActiveDropdown(null);
              }}
            >
              <a
                href={item.href}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-pink-600 hover:bg-pink-50 no-underline"
              >
                <span>{item.label}</span>
                {item.sub && item.sub.length > 0 && (
                  <span className="text-xs opacity-50">▼</span>
                )}
              </a>

              {/* Dropdown */}
              {item.sub && item.sub.length > 0 && activeDropdown === item.label && (
                <ul className="absolute top-full left-0 bg-white border border-pink-100 rounded-xl shadow-lg py-2 min-w-48 z-50 list-none m-0 p-2">
                  {item.sub.map((subItem: string) => (
                    <li key={subItem} className="list-none">
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-pink-50 hover:text-pink-600 rounded-lg no-underline"
                      >
                        {subItem}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {/* Right Icons */}
        <div className="flex items-center gap-3 flex-shrink-0">

          {/* Cart */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative text-gray-500 hover:text-pink-600 p-2 bg-transparent border-0 cursor-pointer"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Login */}
          <button
            onClick={() => navigate('/login')}
            className="hidden md:block bg-pink-600 text-white text-sm px-4 py-2 rounded-full border-0 cursor-pointer hover:bg-pink-700"
          >
            登入
          </button>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-gray-600 text-xl p-2 bg-transparent border-0 cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-pink-100 px-4 py-4">
          {/* Mobile Search */}
          <div className="mb-4">
            <SearchBar />
          </div>
          {NAV_ITEMS.map((item: NavItem) => (
            <div key={item.label} className="mb-1">
              <a
                href={item.href}
                className="block py-3 text-sm font-medium text-gray-700 hover:text-pink-600 border-b border-pink-50 no-underline"
              >
                {item.label}
              </a>
              {item.sub && (
                <div className="pl-4">
                  {item.sub.map((subItem: string) => (
                    <a
                      key={subItem}
                      href="#"
                      className="block py-2 text-sm text-gray-500 hover:text-pink-600 no-underline"
                    >
                      → {subItem}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

    </nav>
  );
};

export default Navbar;
