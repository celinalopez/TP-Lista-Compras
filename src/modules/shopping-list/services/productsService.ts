import type { Product, CreateProductDto, UpdateProductDto } from '../types';

const BASE_URL = 'http://localhost:3001/products';

export const getProducts = async (): Promise<Product[]> => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error('Error al obtener los productos');
  return response.json();
};

export const createProduct = async (product: CreateProductDto): Promise<Product> => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!response.ok) throw new Error('Error al crear el producto');
  return response.json();
};

export const updateProduct = async (id: number, changes: UpdateProductDto): Promise<Product> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  });
  if (!response.ok) throw new Error('Error al actualizar el producto');
  return response.json();
};

export const deleteProduct = async (id: number): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Error al eliminar el producto');
};
