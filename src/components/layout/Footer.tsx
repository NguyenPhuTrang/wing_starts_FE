const Footer = () => {
  return (
    <footer className="bg-white border-t border-pink-100 mt-16">

      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo & About */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">⭐</span>
            <span className="font-bold text-xl text-pink-600">Stars House</span>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed mb-4">
            Wing Stars 官方商城，提供最新周邊商品與應援系列。
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-all no-underline">
              f
            </a>
            <a href="#" className="w-9 h-9 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-all no-underline">
              ig
            </a>
            <a href="#" className="w-9 h-9 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-all no-underline">
              yt
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-gray-700 mb-4 text-sm uppercase tracking-wider">
            商品分類
          </h4>
          <ul className="space-y-2 list-none p-0 m-0">
            {['新品上市', '2026 WS 商品', '2025 WS 商品', '2024 WS 商品', '所有商品'].map((item) => (
              <li key={item}>
                <a href="#" className="text-sm text-gray-500 hover:text-pink-600 transition-colors no-underline">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h4 className="font-bold text-gray-700 mb-4 text-sm uppercase tracking-wider">
            顧客服務
          </h4>
          <ul className="space-y-2 list-none p-0 m-0">
            {['常見問題', '運送服務方式', '退換貨政策', '條款與細則', '會員權益'].map((item) => (
              <li key={item}>
                <a href="#" className="text-sm text-gray-500 hover:text-pink-600 transition-colors no-underline">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-gray-700 mb-4 text-sm uppercase tracking-wider">
            聯絡我們
          </h4>
          <ul className="space-y-3 list-none p-0 m-0">
            <li className="flex items-start gap-2">
              <span className="text-pink-400 mt-0.5">📍</span>
              <span className="text-sm text-gray-500">高雄市左營區崇德路428號</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-400 mt-0.5">📞</span>
              <span className="text-sm text-gray-500">07-3418088</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-400 mt-0.5">🕐</span>
              <span className="text-sm text-gray-500">週二至週日 13:00–20:30</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-400 mt-0.5">✉️</span>
              <span className="text-sm text-gray-500">starshouse@ktcce.com.tw</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Payment Icons */}
      <div className="border-t border-pink-50 py-6 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {['VISA', 'Master', 'JCB', 'Apple Pay'].map((pay) => (
              <span
                key={pay}
                className="px-3 py-1 bg-gray-100 rounded text-xs text-gray-500 font-medium"
              >
                {pay}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-400">
            © 2026 Stars House｜Wing Stars商城. All rights reserved. 統編 70557661
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
