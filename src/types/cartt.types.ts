export interface DessertItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  image: string;
  category: string;
}

export interface CartItem extends DessertItem {
  quantity: number;
}