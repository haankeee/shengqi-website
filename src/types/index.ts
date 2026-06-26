export interface Product {
  id: string;
  model: string;
  category: string;
  capacity: string;
  pressure: string;
  material: string;
  certification: string;
  image: string;
  description: string;
}

export interface Case {
  id: string;
  title: string;
  client: string;
  product: string;
  description: string;
  images: string[];
}

export interface Advantage {
  icon: string;
  title: string;
  description: string;
}
