import type { Category } from './raw.types';

export type ProductModel = {
  id: string;
  name: string;
  price: number;
};

export type InventoryModel = Record<Category, ProductModel[]>;
