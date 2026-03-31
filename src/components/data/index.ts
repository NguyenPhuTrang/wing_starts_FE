import { NavItem, Product, Banner } from '../types';

export const NAV_ITEMS: NavItem[] = [
  { label: '首頁', href: '#' },
  { label: '所有商品', href: '#products' },
  { label: '新品上市', href: '#new' },
  {
    label: '2026 Wing Stars',
    href: '#',
    sub: [
      '2026 WS櫻之學院系列',
      '2026 WS成軍2週年系列',
      '2026 WS生日會',
      '2026 WS春節系列商品',
    ],
  },
  {
    label: '2025 Wing Stars',
    href: '#',
    sub: [
      '2025 WS Q版插畫系列',
      '2025 心動時刻主題系列',
      '2025 WS 個人應援系列',
      '2025 WS Cheer It Up單曲系列',
    ],
  },
  { label: '會員權益', href: '#member' },
];

export const BANNERS: Banner[] = [
  {
    id: 1,
    title: '2026 WS 櫻之學院系列',
    subtitle: 'Cherry Blossom Academy',
    cta: '立即選購',
    gradient: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 40%, #f48fb1 100%)',
    accent: '#c2185b',
    emoji: '🌸',
    tag: 'NEW',
  },
  {
    id: 2,
    title: '2026 WS 成軍2週年系列',
    subtitle: '2nd Anniversary Collection',
    cta: '立即選購',
    gradient: 'linear-gradient(135deg, #e8eaf6 0%, #c5cae9 40%, #9fa8da 100%)',
    accent: '#3949ab',
    emoji: '⭐',
    tag: '限量',
  },
  {
    id: 3,
    title: 'Cheer It Up 單曲系列',
    subtitle: 'Official Merchandise',
    cta: '立即選購',
    gradient: 'linear-gradient(135deg, #fff8e1 0%, #ffecb3 40%, #ffe082 100%)',
    accent: '#f57f17',
    emoji: '✨',
    tag: 'HOT',
  },
];

export const PRODUCTS: Product[] = [
  { id: 1, name: '2026 WS櫻之學院 | 流沙杯墊', price: 250, status: 'add', badge: null, series: '櫻之學院', color: '#fce4ec', icon: '🧸' },
  { id: 2, name: '2026 WS櫻之學院 | 女孩應援毛巾', price: 450, status: 'soldout', badge: '預購中', series: '櫻之學院', color: '#fce4ec', icon: '🎀' },
  { id: 3, name: '2026 WS櫻之學院 | 小書包', price: 300, status: 'add', badge: '限量預購中', series: '櫻之學院', color: '#fce4ec', icon: '👜' },
  { id: 4, name: '2026 WS櫻之學院 | 伸縮卡套', price: 200, status: 'add', badge: '限量預購中', series: '櫻之學院', color: '#fce4ec', icon: '📁' },
  { id: 5, name: '2026 WS櫻之學院 | 磁吸卡磚', price: 200, status: 'sold', badge: null, series: '櫻之學院', color: '#fce4ec', icon: '🪄' },
  { id: 6, name: '2026 WS櫻之學院 | 資料夾', price: 250, status: 'add', badge: null, series: '櫻之學院', color: '#fce4ec', icon: '📁' },
  { id: 7, name: '2026 WS成軍2週年滑鼠墊(團體款)', price: 450, status: 'add', badge: null, series: '成軍2週年', color: '#e8eaf6', icon: '🎪' },
  { id: 8, name: '2026 WS LOGO帆布托特袋', price: 450, status: 'add', badge: null, series: '成軍2週年', color: '#e8eaf6', icon: '👜' },
];