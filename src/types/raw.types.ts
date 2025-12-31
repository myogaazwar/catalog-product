type RawItem<T> = {
  key: string;
  value: T;
};

export type Category = 'ATK' | 'FURNITURE';

export type ProductList = Record<Category, RawItem<string>[]>;
export type PriceList = Record<Category, RawItem<number>[]>;
