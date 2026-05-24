export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category_id: string;
  is_available: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price_at_time: number;
  product?: Product;
}

export interface Order {
  id: string;
  customer_name: string;
  total_price: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  created_at: string;
  order_items?: OrderItem[];
}

export interface CartItem extends Product {
  quantity: number;
}
