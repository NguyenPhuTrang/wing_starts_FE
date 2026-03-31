import { useState, useEffect } from 'react';
import { BANNERS } from '../data';
import { Banner as BannerType } from '../types';

const Banner = () => {
  const [current, setCurrent] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % BANNERS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentBanner: BannerType = BANNERS[current];

  return (
    <section className="w-full overflow-hidden">
      
      <div
        className="relative w-full flex items-center justify-center transition-all duration-700"
        style={{ background: currentBanner.gradient, minHeight: '420px' }}
      >
        <div className="absolute top-8 right-16 w-32 h-32 rounded-full opacity-20" style={{ background: currentBanner.accent }} />
        <div className="absolute bottom-8 left-16 w-20 h-20 rounded-full opacity-20" style={{ background: currentBanner.accent }} />
        <div className="absolute top-16 left-32 w-10 h-10 rounded-full opacity-25" style={{ background: currentBanner.accent }} />

       <div className="relative z-10 text-center px-8 py-16 animate-fadeInUp">
          <span
            className="inline-block px-4 py-1 rounded-full text-xs font-bold text-white mb-4"
            style={{ background: currentBanner.accent }}
          >
            {currentBanner.tag}
          </span>

          <div className="text-6xl mb-4">{currentBanner.emoji}</div>

          <h1
            className="text-3xl md:text-5xl font-bold mb-3"
            style={{ color: currentBanner.accent }}
          >
            {currentBanner.title}
          </h1>

          <p className="text-base md:text-lg text-gray-500 mb-8 tracking-widest uppercase">
            {currentBanner.subtitle}
          </p>

          <a
            href="#products"
            className="inline-block px-8 py-3 rounded-full text-white font-semibold text-sm shadow-lg"
            style={{ background: currentBanner.accent }}
          >
            {currentBanner.cta} →
          </a>
        </div>
      </div>

      <div className="flex justify-center gap-2 py-4 bg-white">
        {BANNERS.map((_: BannerType, index: number) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className="rounded-full border-0 cursor-pointer transition-all duration-300"
            style={{
              width: current === index ? '24px' : '8px',
              height: '8px',
              background: current === index ? '#db2777' : '#f9a8d4',
            }}
          />
        ))}
      </div>

      <div className="bg-pink-50 py-6 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: '🌟', label: '新品上市', count: '24件商品' },
            { icon: '🌸', label: '2026 WS 商品', count: '18件商品' },
            { icon: '💫', label: '2025 WS 商品', count: '32件商品' },
            { icon: '⭐', label: '2024 WS 商品', count: '45件商品' },
          ].map((cat) => (
            <a
              key={cat.label}
              href="#"
              className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-sm hover:shadow-md transition-shadow no-underline"
            >
              <span className="text-2xl">{cat.icon}</span>
              <div>
                <div className="text-sm font-semibold text-gray-700">{cat.label}</div>
                <div className="text-xs text-gray-400">{cat.count}</div>
              </div>
            </a>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Banner;
