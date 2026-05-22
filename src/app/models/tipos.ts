export interface Sapato {
  id?: string;
  name: string;
  brand: string;
  gender: string;
  price: number;
  stock: number;
  imageUrl: string;
  rating?: number;
}

export interface Usuario {
  id?: string;
  nome: string;
  email: string;
  password?: string;
}