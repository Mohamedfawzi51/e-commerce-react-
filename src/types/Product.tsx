export interface Product {
  id: number;
  img: string;
  title: string;
  description: string;
  price: number;
}
export interface CollectionItem {
  id: number;
  title: string;
  subtitle: string;
  price: number;
  image: string;
  featured?: boolean;
  offset?: boolean;
}
