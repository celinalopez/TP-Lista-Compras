export interface Product {
  id: number;
  name: string;
  quantity: number;
  unit: string;
  done: boolean;
}

export type CreateProductDto = Omit<Product, 'id'>;
export type UpdateProductDto = Partial<Omit<Product, 'id'>>;
