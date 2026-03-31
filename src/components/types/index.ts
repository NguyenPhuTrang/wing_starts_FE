export interface Product {
  id: number;
  name: string;
  price: number;
  status: 'add' | 'sold' | 'soldout';
  badge: string | null;
  series: string;
  color: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
  sub?: string[];
}

export interface Banner {
  id: number;
  title: string;
  subtitle: string;
  cta: string;
  gradient: string;
  accent: string;
  emoji: string;
  tag: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  icon: string;
  quantity: number;
}